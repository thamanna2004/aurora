import { SEED_ROOMS, SEED_USERS, createSeedBooking } from '../data/seedData';

const KEYS = {
  users: 'aurora_users',
  rooms: 'aurora_rooms',
  bookings: 'aurora_bookings',
  nextUserId: 'aurora_next_user_id',
  nextBookingId: 'aurora_next_booking_id',
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function ensureSeedData() {
  if (!localStorage.getItem(KEYS.rooms)) {
    write(KEYS.rooms, SEED_ROOMS);
  }
  if (!localStorage.getItem(KEYS.users)) {
    write(KEYS.users, SEED_USERS);
    write(KEYS.nextUserId, SEED_USERS.length + 1);
  }
  if (!localStorage.getItem(KEYS.bookings)) {
    write(KEYS.bookings, [createSeedBooking()]);
    write(KEYS.nextBookingId, 2);
  }
}

export function getRooms() {
  ensureSeedData();
  return read(KEYS.rooms, SEED_ROOMS);
}

export function saveRooms(rooms) {
  write(KEYS.rooms, rooms);
}

export function getUsers() {
  ensureSeedData();
  return read(KEYS.users, SEED_USERS);
}

export function saveUsers(users) {
  write(KEYS.users, users);
}

export function getBookings() {
  ensureSeedData();
  return read(KEYS.bookings, []);
}

export function saveBookings(bookings) {
  write(KEYS.bookings, bookings);
}

export function nextUserId() {
  const id = read(KEYS.nextUserId, SEED_USERS.length + 1);
  write(KEYS.nextUserId, id + 1);
  return id;
}

export function nextBookingId() {
  const id = read(KEYS.nextBookingId, 2);
  write(KEYS.nextBookingId, id + 1);
  return id;
}

export function publicUser(user) {
  const { password: _password, ...rest } = user;
  return rest;
}

export function enrichBooking(booking, rooms, users) {
  const room = rooms.find((r) => r.id === booking.roomId);
  const user = users.find((u) => u.id === booking.userId);
  return {
    ...booking,
    roomName: room?.name,
    roomImage: room?.image,
    roomCategory: room?.category,
    userName: user?.name,
    userEmail: user?.email,
  };
}

export function nightsBetween(checkIn, checkOut) {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  return Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));
}

export function hasBookingConflict(bookings, roomId, checkIn, checkOut, excludeId) {
  return bookings.some(
    (b) =>
      b.id !== excludeId &&
      b.roomId === roomId &&
      b.status === 'confirmed' &&
      !(b.checkOut <= checkIn || b.checkIn >= checkOut)
  );
}
