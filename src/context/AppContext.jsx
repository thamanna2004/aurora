import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  ensureSeedData,
  getRooms,
  saveRooms,
  getUsers,
  saveUsers,
  getBookings,
  saveBookings,
  nextUserId,
  nextBookingId,
  publicUser,
  enrichBooking,
  nightsBetween,
  hasBookingConflict,
} from '../lib/localStore';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('aurora_token') || null);
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState({ rooms: false, bookings: false, auth: true });
  const [error, setError] = useState(null);

  const loadUserFromToken = (sessionToken) => {
    if (!sessionToken) return null;
    const users = getUsers();
    const match = users.find((u) => String(u.id) === sessionToken);
    return match ? publicUser(match) : null;
  };

  useEffect(() => {
    ensureSeedData();
    const profile = loadUserFromToken(token);
    if (token && !profile) {
      logout();
    } else {
      setUser(profile);
    }
    setLoading((prev) => ({ ...prev, auth: false }));
    fetchRooms();
  }, [token]);

  const fetchRooms = async () => {
    setLoading((prev) => ({ ...prev, rooms: true }));
    try {
      setRooms(getRooms());
    } catch (err) {
      console.error(err);
      setError('Failed to load luxury room catalog.');
    } finally {
      setLoading((prev) => ({ ...prev, rooms: false }));
    }
  };

  const fetchMyBookings = async () => {
    if (!token) return;
    setLoading((prev) => ({ ...prev, bookings: true }));
    try {
      const allBookings = getBookings();
      const catalog = getRooms();
      const users = getUsers();
      const mine = allBookings
        .filter((b) => String(b.userId) === token)
        .map((b) => enrichBooking(b, catalog, users));
      setBookings(mine);
    } catch (err) {
      console.error(err);
      setError('Failed to retrieve booking history.');
    } finally {
      setLoading((prev) => ({ ...prev, bookings: false }));
    }
  };

  const login = async (email, password) => {
    setError(null);
    const users = getUsers();
    const match = users.find((u) => u.email === email.toLowerCase());
    if (!match || match.password !== password) {
      const message = 'Invalid email or password.';
      setError(message);
      throw new Error(message);
    }

    const sessionToken = String(match.id);
    localStorage.setItem('aurora_token', sessionToken);
    setToken(sessionToken);
    const profile = publicUser(match);
    setUser(profile);
    return profile;
  };

  const register = async (name, email, password, phone) => {
    setError(null);
    const users = getUsers();
    const normalizedEmail = email.toLowerCase();

    if (users.some((u) => u.email === normalizedEmail)) {
      const message = 'An account with this email already exists.';
      setError(message);
      throw new Error(message);
    }

    const defaultPrefs = { pillowMenu: 'Standard', dietary: 'None', notifications: true };
    const newUser = {
      id: nextUserId(),
      email: normalizedEmail,
      password,
      name,
      role: 'user',
      phone: phone || '',
      preferences: defaultPrefs,
    };

    saveUsers([...users, newUser]);

    const sessionToken = String(newUser.id);
    localStorage.setItem('aurora_token', sessionToken);
    setToken(sessionToken);
    const profile = publicUser(newUser);
    setUser(profile);
    return profile;
  };

  const logout = () => {
    localStorage.removeItem('aurora_token');
    setToken(null);
    setUser(null);
    setBookings([]);
  };

  const updatePreferences = async (name, phone, preferences) => {
    if (!token) return;
    setError(null);
    const users = getUsers();
    const updated = users.map((u) =>
      String(u.id) === token ? { ...u, name, phone, preferences: preferences || {} } : u
    );
    saveUsers(updated);
    const profile = publicUser(updated.find((u) => String(u.id) === token));
    setUser(profile);
    return profile;
  };

  const createBooking = async (roomId, checkIn, checkOut, guests, specialRequests) => {
    if (!token) {
      throw new Error('Please log in or sign up to finalize your reservation.');
    }
    setError(null);

    const catalog = getRooms();
    const room = catalog.find((r) => r.id === roomId);
    if (!room) {
      throw new Error('The requested room does not exist.');
    }

    if (guests > room.maxGuests) {
      throw new Error(`This suite can accommodate a maximum of ${room.maxGuests} guests.`);
    }

    const allBookings = getBookings();
    if (hasBookingConflict(allBookings, roomId, checkIn, checkOut)) {
      throw new Error(
        'The selected room is unfortunately reserved for those dates. Please try another luxury suite or adjust dates.'
      );
    }

    const totalAmount = room.price * nightsBetween(checkIn, checkOut);
    const booking = {
      id: nextBookingId(),
      userId: Number(token),
      roomId,
      checkIn,
      checkOut,
      guests,
      totalAmount,
      status: 'confirmed',
      specialRequests: specialRequests || '',
    };

    saveBookings([...allBookings, booking]);
    fetchMyBookings();
    return booking;
  };

  const fetchAllBookingsAdmin = async () => {
    if (!token || user?.role !== 'admin') return [];
    const catalog = getRooms();
    const users = getUsers();
    return getBookings()
      .map((b) => enrichBooking(b, catalog, users))
      .sort((a, b) => new Date(b.checkIn) - new Date(a.checkIn));
  };

  const saveRoomAdmin = async (roomData) => {
    if (!token || user?.role !== 'admin') return;
    const catalog = getRooms();
    const isEdit = !!roomData.id;

    const updated = isEdit
      ? catalog.map((r) => (r.id === roomData.id ? { ...r, ...roomData } : r))
      : [...catalog, { ...roomData, id: Math.max(0, ...catalog.map((r) => r.id)) + 1 }];

    saveRooms(updated);
    fetchRooms();
  };

  const updateBookingStatus = async (bookingId, status) => {
    if (!token) return;
    const allBookings = getBookings();
    const booking = allBookings.find((b) => b.id === bookingId);
    if (!booking) {
      throw new Error('Booking entry not found.');
    }
    if (user?.role !== 'admin' && booking.userId !== Number(token)) {
      throw new Error('Forbidden. You cannot modify other guests reservations.');
    }

    const updated = allBookings.map((b) => (b.id === bookingId ? { ...b, status } : b));
    saveBookings(updated);
    fetchMyBookings();
  };

  return (
    <AppContext.Provider
      value={{
        user,
        token,
        rooms,
        bookings,
        loading,
        error,
        login,
        register,
        logout,
        fetchRooms,
        fetchMyBookings,
        updatePreferences,
        createBooking,
        fetchAllBookingsAdmin,
        saveRoomAdmin,
        updateBookingStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
