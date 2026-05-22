import React, { useState, useEffect } from 'react';
import PageMeta from '../components/seo/PageMeta';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { ArrowLeft, ArrowRight, X, Sparkles, Check, Heart, Minimize, Users, ShieldAlert } from 'lucide-react';

export default function Suites() {
  const { rooms, user, createBooking } = useAppContext();
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedRoom, setSelectedRoom] = useState(null);

  // Booking states inside detail drawer
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');
  const [specialRequests, setSpecialRequests] = useState('');
  const [bookingStatus, setBookingStatus] = useState({ success: null, message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Categories extraction
  const categories = ['All', 'Signature Suite', 'Luxury Suite', 'Presidential Penthouse', 'Deluxe Suite'];

  const filteredRooms = selectedCategory === 'All' 
    ? rooms 
    : rooms.filter(room => room.category === selectedCategory);

  const handleRoomClick = (room) => {
    setSelectedRoom(room);
    setBookingStatus({ success: null, message: '' });
    // Reset booking fields
    setCheckIn('');
    setCheckOut('');
    setGuests(room.maxGuests.toString());
    setSpecialRequests('');
  };

  const handleDrawerBooking = async (e) => {
    e.preventDefault();
    if (!user) {
      setBookingStatus({ 
        success: false, 
        message: 'Please sign in to complete your reservation.' 
      });
      setTimeout(() => navigate('/dashboard'), 2500);
      return;
    }

    setIsSubmitting(true);
    setBookingStatus({ success: null, message: '' });

    try {
      await createBooking(
        selectedRoom.id,
        checkIn,
        checkOut,
        parseInt(guests),
        specialRequests
      );
      setBookingStatus({
        success: true,
        message: 'Luxury booking registered! You can view it in your dashboard.'
      });
      setCheckIn('');
      setCheckOut('');
      setSpecialRequests('');
      setTimeout(() => {
        setSelectedRoom(null);
      }, 3000);
    } catch (error) {
      setBookingStatus({
        success: false,
        message: error.message || 'The selected suite is fully booked on these dates.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Calculate pricing summary inside drawer
  const calculateTotal = () => {
    if (!checkIn || !checkOut || !selectedRoom) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const nights = Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));
    return selectedRoom.price * nights;
  };

  const getNights = () => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    return Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));
  };

  return (
    <div className="bg-luxury-cream min-h-screen text-celestial-deep pt-28 md:pt-32 pb-24 relative aurora-glow-container">
      <PageMeta
        title="Singular Spaces"
        path="/suites"
        description="Explore Aurora signature suites and residences—curated comfort, local design, and bespoke stays."
      />
      
      <div className="container-editorial space-y-12 relative z-10">
        
        <div className="text-center space-y-5 max-w-2xl mx-auto reveal">
          <span className="section-eyebrow text-aurora-rose">Collection</span>
          <h1 className="type-section text-celestial-deep">Singular Spaces</h1>
          <p className="type-body text-luxury-slate">
            No two Aurora properties are alike—from historic finishes to locally curated art. Each stay is a one-of-a-kind design story.
          </p>
          <div className="rule-gold mx-auto reveal-line" />
        </div>

        {/* MIDDLE: Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 border-b border-luxury-sand pb-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-3 rounded-full text-xs font-sans tracking-widest uppercase transition-all duration-300 ${
                selectedCategory === cat 
                  ? 'bg-celestial-night text-white font-medium shadow-md shadow-black/10' 
                  : 'bg-white/60 border border-luxury-sand text-luxury-slate hover:text-celestial-deep hover:bg-white'
              }`}
            >
              {cat}s
            </button>
          ))}
        </div>

        {/* LOWER: Suites Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-6">
          {filteredRooms.map(room => (
            <div 
              key={room.id}
              onClick={() => handleRoomClick(room)}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-luxury-sand group cursor-pointer flex flex-col justify-between hover:shadow-md transition-all duration-300"
            >
              {/* Image box */}
              <div className="relative overflow-hidden aspect-[16/10] w-full">
                <div className="absolute inset-0 bg-black/15 group-hover:bg-black/5 transition-colors duration-300 z-10"></div>
                <img 
                  src={room.image} 
                  alt={room.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Meta details tag */}
                <div className="absolute top-6 left-6 z-20 flex gap-2">
                  <span className="glass-panel bg-black/35 border-white/20 text-white text-[9px] tracking-widest uppercase font-medium px-4 py-1.5 rounded-full">
                    {room.category}
                  </span>
                </div>
              </div>

              {/* Text content details */}
              <div className="p-8 space-y-4">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-xl font-display uppercase tracking-wider text-celestial-deep font-bold group-hover:text-luxury-gold transition-colors duration-300">
                    {room.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-luxury-slate font-sans">
                    <Minimize size={14} className="text-luxury-gold" />
                    <span>{room.size} sq ft</span>
                  </div>
                </div>

                <p className="text-xs text-luxury-slate font-sans font-light leading-relaxed tracking-wider line-clamp-3">
                  {room.description}
                </p>

                {/* Amenities grid (showing first 3) */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {room.amenities.slice(0, 3).map((amenity, i) => (
                    <span 
                      key={i} 
                      className="bg-luxury-sand text-luxury-slate text-[9px] tracking-widest uppercase px-3 py-1.5 rounded-lg"
                    >
                      {amenity}
                    </span>
                  ))}
                  {room.amenities.length > 3 && (
                    <span className="bg-luxury-sand text-luxury-gold text-[9px] tracking-widest uppercase px-3 py-1.5 rounded-lg font-semibold">
                      +{room.amenities.length - 3} More
                    </span>
                  )}
                </div>

                {/* Bottom details price bar */}
                <div className="pt-6 border-t border-luxury-sand flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-luxury-gold font-sans">${room.price}</span>
                    <span className="text-[10px] uppercase tracking-widest text-luxury-slate">/ Night</span>
                  </div>
                  <span className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold text-celestial-deep group-hover:text-luxury-gold transition-colors">
                    <span>Reserve Suite</span>
                    <ArrowRight size={14} className="text-aurora-teal group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* ==========================================
         SLIDE-OUT DRAWER OVERLAY DETAILS
         ========================================== */}
      {selectedRoom && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex justify-end transition-opacity duration-300">
          
          {/* Dismiss Click Area */}
          <div className="absolute inset-0" onClick={() => setSelectedRoom(null)}></div>

          {/* Drawer Body container */}
          <div className="relative w-full max-w-2xl bg-white min-h-screen shadow-2xl p-8 md:p-12 overflow-y-auto z-10 flex flex-col justify-between animate-fade-in-up">
            
            <div className="space-y-8">
              {/* Close & Header */}
              <div className="flex justify-between items-center">
                <button 
                  onClick={() => setSelectedRoom(null)}
                  className="p-2 border border-luxury-sand text-luxury-slate rounded-full hover:text-celestial-deep hover:border-celestial-deep transition-all duration-300"
                >
                  <X size={18} />
                </button>
                <span className="text-[9px] tracking-[0.3em] uppercase text-luxury-gold font-semibold">AURORA REGISTRY</span>
              </div>

              {/* Room Showcase Image */}
              <div className="rounded-3xl overflow-hidden aspect-video shadow-md border border-luxury-sand relative">
                <img 
                  src={selectedRoom.image} 
                  alt={selectedRoom.name} 
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-6 left-6 z-20 glass-panel bg-black/45 border-white/10 text-white text-[10px] tracking-widest uppercase px-4 py-2 rounded-full flex items-center gap-2">
                  <Minimize size={14} className="text-luxury-gold" />
                  <span>{selectedRoom.size} sq ft</span>
                  <span className="text-white/30">|</span>
                  <Users size={14} className="text-luxury-gold" />
                  <span>Max {selectedRoom.maxGuests} Guests</span>
                </span>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[9px] tracking-[0.25em] uppercase text-luxury-gold font-bold block">{selectedRoom.category}</span>
                  <h2 className="text-3xl font-display uppercase tracking-wider text-celestial-deep font-extrabold">
                    {selectedRoom.name}
                  </h2>
                </div>

                <p className="text-xs sm:text-sm text-luxury-slate font-light leading-relaxed tracking-wider">
                  {selectedRoom.description}
                </p>
              </div>

              {/* Luxury Amenities List */}
              <div className="space-y-4 pt-4 border-t border-luxury-sand">
                <h4 className="text-xs tracking-[0.3em] uppercase text-celestial-deep font-semibold">BESPOKE ROOM LUXURIES</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {selectedRoom.amenities.map((amenity, i) => (
                    <div key={i} className="flex items-center gap-3 text-xs text-luxury-slate font-sans">
                      <div className="p-1 rounded-full bg-aurora-teal/10 text-aurora-teal border border-aurora-teal/20">
                        <Check size={12} />
                      </div>
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reservation widget */}
              <div className="pt-8 border-t border-luxury-sand space-y-6">
                <h4 className="text-xs tracking-[0.3em] uppercase text-celestial-deep font-semibold">SCHEDULE GEODESIC LODGING</h4>
                
                {bookingStatus.message && (
                  <div className={`p-4 rounded-xl flex items-center gap-3 text-xs tracking-wider uppercase font-medium ${
                    bookingStatus.success ? 'bg-aurora-teal/10 border border-aurora-teal/30 text-aurora-teal' : 'bg-red-50 border border-red-200 text-red-500'
                  }`}>
                    {bookingStatus.success ? <Sparkles size={16} /> : <ShieldAlert size={16} />}
                    <span>{bookingStatus.message}</span>
                  </div>
                )}

                <form onSubmit={handleDrawerBooking} className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-luxury-sand/35 border border-luxury-sand p-6 rounded-2xl">
                  
                  {/* Check-In */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] tracking-[0.25em] uppercase text-luxury-slate font-bold pl-1">CHECK-IN</label>
                    <input 
                      type="date" 
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="bg-white border border-luxury-sand text-celestial-deep rounded-xl px-4 py-3 text-xs font-sans focus:outline-none focus:border-luxury-gold"
                    />
                  </div>

                  {/* Check-Out */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] tracking-[0.25em] uppercase text-luxury-slate font-bold pl-1">CHECK-OUT</label>
                    <input 
                      type="date" 
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      required
                      min={checkIn || new Date().toISOString().split('T')[0]}
                      className="bg-white border border-luxury-sand text-celestial-deep rounded-xl px-4 py-3 text-xs font-sans focus:outline-none focus:border-luxury-gold"
                    />
                  </div>

                  {/* Guests */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] tracking-[0.25em] uppercase text-luxury-slate font-bold pl-1">GUESTS</label>
                    <select 
                      value={guests} 
                      onChange={(e) => setGuests(e.target.value)}
                      className="bg-white border border-luxury-sand text-celestial-deep rounded-xl px-4 py-3 text-xs font-sans focus:outline-none focus:border-luxury-gold"
                    >
                      {[...Array(selectedRoom.maxGuests)].map((_, i) => (
                        <option key={i+1} value={i+1}>
                          {i+1} Elite Guest{i > 0 ? 's' : ''}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Price marker */}
                  <div className="flex flex-col justify-end bg-white/60 p-4 border border-luxury-sand rounded-xl text-right">
                    <span className="text-[9px] tracking-widest uppercase text-luxury-slate block">RATE / NIGHT</span>
                    <span className="text-xl font-bold text-luxury-gold font-sans">${selectedRoom.price}</span>
                  </div>

                  {/* Calculations breakdown */}
                  {checkIn && checkOut && (
                    <div className="sm:col-span-2 bg-white p-4 border border-luxury-sand rounded-xl flex justify-between items-center text-xs">
                      <div>
                        <p className="font-semibold text-celestial-deep uppercase tracking-wider">{selectedRoom.name}</p>
                        <p className="text-luxury-slate">{getNights()} Nights × ${selectedRoom.price}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-[9px] tracking-widest text-luxury-slate uppercase block">TOTAL AMOUNT</span>
                        <span className="text-base font-bold text-luxury-gold font-sans">${calculateTotal()}</span>
                      </div>
                    </div>
                  )}

                  {/* Special preferences */}
                  <div className="sm:col-span-2 flex flex-col gap-1.5">
                    <label className="text-[9px] tracking-[0.25em] uppercase text-luxury-slate font-bold pl-1">SPECIAL PREFERENCES</label>
                    <textarea 
                      rows="2"
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="E.g., memory foam pillows, chilled champagne..."
                      className="bg-white border border-luxury-sand text-celestial-deep rounded-xl px-4 py-3 text-xs font-sans placeholder-luxury-slate/30 focus:outline-none focus:border-luxury-gold resize-none"
                    ></textarea>
                  </div>

                  {/* Action button */}
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="sm:col-span-2 bg-gradient-to-r from-aurora-teal to-aurora-blue text-celestial-deep hover:shadow-[0_0_15px_rgba(13,222,190,0.25)] text-xs tracking-[0.2em] uppercase font-bold py-4 rounded-xl transition-all duration-300"
                  >
                    {isSubmitting ? 'Requesting Sanctuary...' : 'Confirm Sanctuary Booking'}
                  </button>

                </form>
              </div>

            </div>

            <div className="pt-12 text-center">
              <span className="text-[9px] tracking-[0.4em] uppercase text-luxury-slate">AURORA RESORTS & SANCTUARIES</span>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
