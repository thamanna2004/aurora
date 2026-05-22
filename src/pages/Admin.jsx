import React, { useState, useEffect } from 'react';
import PageMeta from '../components/seo/PageMeta';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Shield, Users, Calendar, DollarSign, Sparkles, AlertCircle, RefreshCw, Key } from 'lucide-react';

export default function Admin() {
  const { user, rooms, fetchAllBookingsAdmin, saveRoomAdmin, updateBookingStatus } = useAppContext();
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState({ totalBookings: 0, revenue: 0, occupancy: 75 });
  
  // Pricing states
  const [editingRoomId, setEditingRoomId] = useState(null);
  const [newPrice, setNewPrice] = useState('');

  useEffect(() => {
    // Security redirect
    if (!user || user.role !== 'admin') {
      navigate('/dashboard');
      return;
    }
    loadData();
  }, [user]);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchAllBookingsAdmin();
      setBookings(data);
      
      // Calculate dynamic metrics
      const activeBookings = data.filter(b => b.status === 'confirmed');
      const grossRevenue = data
        .filter(b => b.status !== 'cancelled')
        .reduce((sum, b) => sum + b.totalAmount, 0);

      setMetrics({
        totalBookings: data.length,
        revenue: grossRevenue,
        occupancy: activeBookings.length > 0 ? Math.min(100, Math.ceil((activeBookings.length / 4) * 100)) : 0
      });

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (bookingId, status) => {
    try {
      await updateBookingStatus(bookingId, status);
      loadData(); // reload
    } catch (err) {
      alert(err.message || 'Failed to modify reservation status.');
    }
  };

  const handlePriceEditClick = (room) => {
    setEditingRoomId(room.id);
    setNewPrice(room.price.toString());
  };

  const handleSavePrice = async (room) => {
    try {
      await saveRoomAdmin({
        ...room,
        price: parseFloat(newPrice)
      });
      setEditingRoomId(null);
      loadData(); // reload stats
    } catch (err) {
      alert(err.message || 'Failed to update pricing.');
    }
  };

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="bg-luxury-cream min-h-screen text-celestial-deep pt-32 pb-24 relative aurora-glow-container">
      <PageMeta title="Admin" path="/admin" noindex />
      <div className="max-w-7xl mx-auto px-6 space-y-12 relative z-10">
        
        {/* UPPER: Symmetrical Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-luxury-sand">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-luxury-gold">
              <Shield size={16} className="animate-pulse" />
              <span className="text-xs tracking-[0.3em] uppercase font-semibold">ADMIN COMMAND PORTAL</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-display uppercase tracking-wider font-extrabold text-celestial-deep">
              RESORT OVERVIEW
            </h1>
          </div>

          <button 
            onClick={loadData}
            className="flex items-center gap-2 px-5 py-2.5 bg-white border border-luxury-sand text-luxury-slate hover:text-celestial-deep rounded-full text-xs tracking-wider uppercase font-semibold transition-all duration-300 hover:shadow-sm"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            <span>Sync Register</span>
          </button>
        </div>

        {/* MIDDLE 1: Analytics metrics cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Gross revenue */}
          <div className="bg-white border border-luxury-sand p-8 rounded-3xl shadow-sm flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] tracking-widest text-luxury-slate uppercase block">GROSS REGISTERED REVENUE</span>
              <span className="text-3xl font-bold font-sans text-luxury-gold">${metrics.revenue.toLocaleString()}</span>
            </div>
            <div className="p-4 bg-luxury-gold/10 text-luxury-gold rounded-2xl border border-luxury-gold/20">
              <DollarSign size={24} />
            </div>
          </div>

          {/* Card 2: Occupancy */}
          <div className="bg-white border border-luxury-sand p-8 rounded-3xl shadow-sm flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] tracking-widest text-luxury-slate uppercase block">CURRENT ESTIMATED OCCUPANCY</span>
              <span className="text-3xl font-bold font-sans text-aurora-teal">{metrics.occupancy}%</span>
            </div>
            <div className="p-4 bg-aurora-teal/10 text-aurora-teal rounded-2xl border border-aurora-teal/20">
              <Calendar size={24} />
            </div>
          </div>

          {/* Card 3: Registry Total */}
          <div className="bg-white border border-luxury-sand p-8 rounded-3xl shadow-sm flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] tracking-widest text-luxury-slate uppercase block">TOTAL RESERVATIONS INDEX</span>
              <span className="text-3xl font-bold font-sans text-aurora-blue">{metrics.totalBookings}</span>
            </div>
            <div className="p-4 bg-aurora-blue/10 text-aurora-blue rounded-2xl border border-aurora-blue/20">
              <Users size={24} />
            </div>
          </div>

        </div>

        {/* MIDDLE 2: Room Inventory Pricing Manager */}
        <div className="bg-white border border-luxury-sand p-8 rounded-3xl shadow-sm space-y-6">
          <div className="border-b border-luxury-sand pb-4">
            <h2 className="text-lg font-display uppercase tracking-widest text-celestial-deep font-bold">
              CELESTIAL PRICING CONTROLLER (SURGE CAP)
            </h2>
            <p className="text-xs text-luxury-slate font-sans">
              Adjust luxury room pricing schedules in real-time during peak solar auroral wind activity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {rooms.map(room => (
              <div key={room.id} className="border border-luxury-sand p-6 rounded-2xl space-y-4 bg-luxury-sand/15">
                <div className="space-y-1">
                  <span className="text-[8px] tracking-widest text-luxury-gold font-bold uppercase">{room.category}</span>
                  <h3 className="text-sm font-display uppercase tracking-wider text-celestial-deep font-extrabold truncate">{room.name}</h3>
                </div>

                <div className="flex justify-between items-center py-2 border-y border-luxury-sand">
                  <span className="text-[9px] tracking-widest text-luxury-slate uppercase">Current Night Rate</span>
                  {editingRoomId === room.id ? (
                    <div className="flex items-center gap-1.5 max-w-[120px]">
                      <span className="text-xs font-semibold text-luxury-gold">$</span>
                      <input 
                        type="number" 
                        value={newPrice}
                        onChange={(e) => setNewPrice(e.target.value)}
                        className="w-16 bg-white border border-luxury-gold text-celestial-deep rounded px-1.5 py-1 text-xs focus:outline-none"
                      />
                    </div>
                  ) : (
                    <span className="text-sm font-bold text-luxury-gold font-sans">${room.price}</span>
                  )}
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  {editingRoomId === room.id ? (
                    <>
                      <button 
                        onClick={() => setEditingRoomId(null)}
                        className="text-[9px] tracking-widest uppercase text-luxury-slate hover:text-celestial-deep"
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={() => handleSavePrice(room)}
                        className="text-[9px] tracking-widest uppercase text-aurora-teal font-semibold"
                      >
                        Save Price
                      </button>
                    </>
                  ) : (
                    <button 
                      onClick={() => handlePriceEditClick(room)}
                      className="text-[9px] tracking-widest uppercase text-luxury-gold hover:text-luxury-gold-dark font-semibold border border-luxury-gold/30 px-3 py-1.5 rounded-lg bg-white"
                    >
                      Adjust Price
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* LOWER: Booking Register Database management */}
        <div className="bg-white border border-luxury-sand p-8 rounded-3xl shadow-sm space-y-6">
          
          <div className="border-b border-luxury-sand pb-4">
            <h2 className="text-lg font-display uppercase tracking-widest text-celestial-deep font-bold">
              GLOBAL RESERVATION REGISTRY
            </h2>
          </div>

          {loading ? (
            <div className="text-center py-12 text-xs tracking-widest text-luxury-slate uppercase font-medium">
              Synchronizing with database...
            </div>
          ) : bookings.length === 0 ? (
            <div className="text-center py-12 text-xs tracking-widest text-luxury-slate uppercase font-medium">
              No reservations found in the registry database.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs font-sans">
                <thead>
                  <tr className="border-b border-luxury-sand text-luxury-slate tracking-wider uppercase font-semibold text-[9px]">
                    <th className="pb-3.5 pl-2">GUEST</th>
                    <th className="pb-3.5">ARCHITECTURAL SUITE</th>
                    <th className="pb-3.5">CHECK-IN</th>
                    <th className="pb-3.5">CHECK-OUT</th>
                    <th className="pb-3.5 text-right">CHARGED</th>
                    <th className="pb-3.5 text-center">STATUS</th>
                    <th className="pb-3.5 text-right pr-2">ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-luxury-sand/50">
                  {bookings.map(booking => (
                    <tr key={booking.id} className="hover:bg-luxury-sand/10 transition-colors">
                      
                      {/* Guest details */}
                      <td className="py-4 pl-2">
                        <p className="font-semibold text-celestial-deep">{booking.userName}</p>
                        <p className="text-[10px] text-luxury-slate">{booking.userEmail}</p>
                      </td>

                      {/* Suite details */}
                      <td className="py-4">
                        <p className="font-semibold text-celestial-deep">{booking.roomName}</p>
                      </td>

                      {/* Check-in */}
                      <td className="py-4 font-medium text-luxury-slate">{booking.checkIn}</td>

                      {/* Check-out */}
                      <td className="py-4 font-medium text-luxury-slate">{booking.checkOut}</td>

                      {/* Amount charged */}
                      <td className="py-4 text-right font-bold text-luxury-gold font-sans">${booking.totalAmount}</td>

                      {/* Status indicator */}
                      <td className="py-4 text-center">
                        <span className={`text-[8px] tracking-widest uppercase font-semibold px-3 py-1 rounded-full border ${
                          booking.status === 'confirmed' 
                            ? 'bg-aurora-teal/10 border-aurora-teal/30 text-aurora-teal' 
                            : booking.status === 'completed'
                            ? 'bg-aurora-blue/10 border-aurora-blue/30 text-aurora-blue'
                            : 'bg-red-50 border-red-200 text-red-500'
                        }`}>
                          {booking.status}
                        </span>
                      </td>

                      {/* Admin controls */}
                      <td className="py-4 text-right pr-2 space-x-3">
                        {booking.status === 'confirmed' && (
                          <>
                            <button 
                              onClick={() => handleUpdateStatus(booking.id, 'completed')}
                              className="text-[9px] tracking-widest uppercase text-aurora-teal hover:underline font-semibold"
                            >
                              Check Out Guest
                            </button>
                            <button 
                              onClick={() => handleUpdateStatus(booking.id, 'cancelled')}
                              className="text-[9px] tracking-widest uppercase text-red-400 hover:underline font-semibold"
                            >
                              Cancel Stay
                            </button>
                          </>
                        )}
                        {booking.status !== 'confirmed' && (
                          <span className="text-[9px] text-luxury-slate uppercase tracking-widest italic">Archived</span>
                        )}
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
