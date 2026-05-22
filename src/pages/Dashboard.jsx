import React, { useState, useEffect } from 'react';
import PageMeta from '../components/seo/PageMeta';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Sparkles, Calendar, Key, Mail, User, Phone, Check, ShieldAlert, Award, Compass, Heart, LogOut } from 'lucide-react';

export default function Dashboard() {
  const { user, login, register, logout, bookings, fetchMyBookings, updatePreferences, updateBookingStatus } = useAppContext();
  const navigate = useNavigate();

  // Auth form states
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [authError, setAuthError] = useState('');

  // Preference form states
  const [prefName, setPrefName] = useState('');
  const [prefPhone, setPrefPhone] = useState('');
  const [pillowMenu, setPillowMenu] = useState('Memory Foam');
  const [dietary, setDietary] = useState('Vegan');
  const [roomTemp, setRoomTemp] = useState('71');
  const [prefStatus, setPrefStatus] = useState({ success: null, message: '' });

  useEffect(() => {
    if (user) {
      fetchMyBookings();
      setPrefName(user.name || '');
      setPrefPhone(user.phone || '');
      if (user.preferences) {
        setPillowMenu(user.preferences.pillowMenu || 'Memory Foam');
        setDietary(user.preferences.dietary || 'Vegan');
        setRoomTemp(user.preferences.roomTemp || '71');
      }
    }
  }, [user]);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await register(name, email, password, phone);
      }
    } catch (err) {
      setAuthError(err.message || 'Authentication failed. Please verify credentials.');
    }
  };

  const handlePreferencesSubmit = async (e) => {
    e.preventDefault();
    setPrefStatus({ success: null, message: '' });
    try {
      await updatePreferences(prefName, prefPhone, {
        pillowMenu,
        dietary,
        roomTemp
      });
      setPrefStatus({ success: true, message: 'Your personalized lodging preferences have been saved.' });
    } catch (err) {
      setPrefStatus({ success: false, message: err.message || 'Failed to update preferences.' });
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (window.confirm('Are you sure you would like to request cancellation for this celestial getaway?')) {
      try {
        await updateBookingStatus(bookingId, 'cancelled');
        alert('Booking cancelled successfully.');
      } catch (err) {
        alert(err.message || 'Failed to cancel reservation.');
      }
    }
  };

  // Quick fill helper for testing
  const handleQuickFill = (role) => {
    setAuthError('');
    if (role === 'guest') {
      setEmail('guest@aurora.com');
      setPassword('guest123');
    } else if (role === 'admin') {
      setEmail('admin@aurora.com');
      setPassword('admin123');
    }
  };

  return (
    <div className="bg-luxury-cream min-h-screen text-celestial-deep pt-32 pb-24 relative aurora-glow-container">
      <PageMeta title="Member" path="/dashboard" noindex />
      {/* ==========================================
         UNAUTHENTICATED GATEWAY
         ========================================== */}
      {!user ? (
        <div className="max-w-xl mx-auto px-6 relative z-10 space-y-8">
          
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2 text-luxury-gold">
              <Sparkles size={16} />
              <span className="text-xs tracking-[0.3em] uppercase font-semibold">MEMBER REGISTRY</span>
              <Sparkles size={16} />
            </div>
            <h1 className="text-3xl sm:text-5xl font-display uppercase tracking-[0.1em] font-bold text-celestial-deep">
              CELESTIAL ACCESS
            </h1>
            <p className="text-xs text-luxury-slate max-w-sm mx-auto leading-relaxed">
              Unlock access to your active reservations, digital room keys, and personalized sanctuary preferences.
            </p>
          </div>

          <div className="bg-white border border-luxury-sand p-8 rounded-3xl shadow-sm">
            {/* Form selectors */}
            <div className="flex border-b border-luxury-sand pb-4 mb-6">
              <button 
                onClick={() => { setIsLogin(true); setAuthError(''); }}
                className={`w-1/2 text-center text-xs tracking-widest uppercase pb-2 transition-colors font-medium ${
                  isLogin ? 'border-b-2 border-luxury-gold text-celestial-deep' : 'text-luxury-slate hover:text-celestial-deep'
                }`}
              >
                Sign In
              </button>
              <button 
                onClick={() => { setIsLogin(false); setAuthError(''); }}
                className={`w-1/2 text-center text-xs tracking-widest uppercase pb-2 transition-colors font-medium ${
                  !isLogin ? 'border-b-2 border-luxury-gold text-celestial-deep' : 'text-luxury-slate hover:text-celestial-deep'
                }`}
              >
                Create Account
              </button>
            </div>

            {/* Error messaging */}
            {authError && (
              <div className="p-4 bg-red-50 border border-red-200 text-red-500 rounded-xl flex items-center gap-3 text-xs uppercase tracking-wider font-semibold mb-6">
                <ShieldAlert size={16} />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-6">
              
              {!isLogin && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] tracking-widest uppercase text-luxury-slate font-bold pl-1">FULL NAME</label>
                  <div className="relative">
                    <User size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-slate" />
                    <input 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="E.g., Celeste Starwood"
                      className="w-full bg-luxury-sand/40 border border-luxury-sand text-celestial-deep rounded-xl pl-11 pr-4 py-3.5 text-xs font-sans placeholder-luxury-slate/30 focus:outline-none focus:border-luxury-gold"
                    />
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] tracking-widest uppercase text-luxury-slate font-bold pl-1">EMAIL ADDRESS</label>
                <div className="relative">
                  <Mail size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-slate" />
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="E.g., guest@aurora.com"
                    className="w-full bg-luxury-sand/40 border border-luxury-sand text-celestial-deep rounded-xl pl-11 pr-4 py-3.5 text-xs font-sans placeholder-luxury-slate/30 focus:outline-none focus:border-luxury-gold"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] tracking-widest uppercase text-luxury-slate font-bold pl-1">PASSWORD</label>
                <div className="relative">
                  <Key size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-slate" />
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full bg-luxury-sand/40 border border-luxury-sand text-celestial-deep rounded-xl pl-11 pr-4 py-3.5 text-xs font-sans placeholder-luxury-slate/30 focus:outline-none focus:border-luxury-gold"
                  />
                </div>
              </div>

              {!isLogin && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] tracking-widest uppercase text-luxury-slate font-bold pl-1">PHONE NUMBER</label>
                  <div className="relative">
                    <Phone size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-slate" />
                    <input 
                      type="tel" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 012-3456"
                      className="w-full bg-luxury-sand/40 border border-luxury-sand text-celestial-deep rounded-xl pl-11 pr-4 py-3.5 text-xs font-sans placeholder-luxury-slate/30 focus:outline-none focus:border-luxury-gold"
                    />
                  </div>
                </div>
              )}

              <button 
                type="submit" 
                className="w-full bg-celestial-night text-white hover:bg-black text-xs tracking-[0.2em] uppercase font-bold py-4 rounded-xl transition-all duration-300 shadow-md"
              >
                {isLogin ? 'Sign In to Portal' : 'Create Elite Profile'}
              </button>

            </form>

            {/* Quick Credentials Panel for testing */}
            <div className="mt-8 pt-6 border-t border-luxury-sand space-y-3">
              <p className="text-[10px] tracking-widest uppercase text-luxury-slate font-bold text-center">QUICK TESTING LOGINS</p>
              <div className="flex gap-4">
                <button 
                  onClick={() => handleQuickFill('guest')}
                  className="w-1/2 py-2 bg-aurora-teal/10 hover:bg-aurora-teal/20 text-aurora-teal border border-aurora-teal/30 rounded-xl text-[10px] tracking-widest uppercase font-semibold"
                >
                  Quick Guest
                </button>
                <button 
                  onClick={() => handleQuickFill('admin')}
                  className="w-1/2 py-2 bg-luxury-gold/15 hover:bg-luxury-gold/25 text-luxury-gold border border-luxury-gold/30 rounded-xl text-[10px] tracking-widest uppercase font-semibold"
                >
                  Quick Admin
                </button>
              </div>
            </div>

          </div>

        </div>
      ) : (
        
        /* ==========================================
           AUTHENTICATED PORTAL
           ========================================== */
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Welcome header (full-width span inside grid) */}
          <div className="lg:col-span-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-luxury-sand">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-luxury-gold">
                <Award size={16} />
                <span className="text-xs tracking-[0.3em] uppercase font-semibold">AURORA ELITE GOLD</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-display uppercase tracking-wider font-extrabold text-celestial-deep">
                Welcome back, {user.name.split(' ')[0]}
              </h1>
            </div>
            
            <button 
              onClick={logout}
              className="flex items-center gap-2 px-5 py-2.5 bg-red-50 border border-red-200 text-red-500 rounded-full hover:bg-red-100/50 text-xs tracking-wider uppercase font-semibold transition-colors duration-300"
            >
              <LogOut size={14} />
              <span>Sign Out</span>
            </button>
          </div>

          {/* LEFT COLUMN: Booking history (7 columns) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between items-baseline">
                <h2 className="text-xl font-display uppercase tracking-widest text-celestial-deep font-bold">
                  YOUR CELESTIAL RESERVATIONS
                </h2>
                <span className="text-[10px] text-luxury-slate font-sans uppercase tracking-widest">
                  {bookings.length} Booking{bookings.length !== 1 ? 's' : ''}
                </span>
              </div>

              {bookings.length === 0 ? (
                <div className="bg-white border border-luxury-sand p-12 rounded-3xl text-center space-y-4">
                  <Compass size={32} className="mx-auto text-luxury-gold animate-spin-slow" />
                  <p className="text-xs tracking-widest text-luxury-slate uppercase font-medium">NO ACTIVE DOME LODGINGS</p>
                  <button 
                    onClick={() => navigate('/suites')}
                    className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold text-luxury-gold hover:text-celestial-deep transition-colors"
                  >
                    <span>Browse Luxury Suites Catalog</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {bookings.map(booking => (
                    <div 
                      key={booking.id}
                      className="bg-white border border-luxury-sand rounded-3xl overflow-hidden shadow-sm flex flex-col sm:flex-row justify-between"
                    >
                      {/* Booking image banner */}
                      <div className="sm:w-1/3 relative h-40 sm:h-auto">
                        <img 
                          src={booking.roomImage} 
                          alt={booking.roomName} 
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Details content */}
                      <div className="p-6 sm:w-2/3 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <div className="flex justify-between items-baseline">
                            <span className="text-[9px] tracking-widest uppercase text-luxury-gold font-bold">
                              {booking.roomCategory}
                            </span>
                            <span className={`text-[9px] tracking-widest uppercase font-semibold px-3 py-1 rounded-full border ${
                              booking.status === 'confirmed' 
                                ? 'bg-aurora-teal/10 border-aurora-teal/30 text-aurora-teal' 
                                : 'bg-red-50 border-red-200 text-red-500'
                            }`}>
                              {booking.status}
                            </span>
                          </div>
                          <h3 className="text-base font-display uppercase tracking-widest text-celestial-deep font-extrabold">
                            {booking.roomName}
                          </h3>
                        </div>

                        {/* Dates grid */}
                        <div className="grid grid-cols-2 gap-4 border-y border-luxury-sand py-3 text-xs">
                          <div>
                            <span className="text-[8px] tracking-widest text-luxury-slate uppercase block">CHECK-IN</span>
                            <span className="font-semibold text-celestial-deep">{booking.checkIn}</span>
                          </div>
                          <div>
                            <span className="text-[8px] tracking-widest text-luxury-slate uppercase block">CHECK-OUT</span>
                            <span className="font-semibold text-celestial-deep">{booking.checkOut}</span>
                          </div>
                        </div>

                        {/* Price amount and action bar */}
                        <div className="flex justify-between items-center pt-2">
                          <div>
                            <span className="text-[8px] tracking-widest text-luxury-slate uppercase block">TOTAL CHARGED</span>
                            <span className="text-sm font-bold text-luxury-gold font-sans">${booking.totalAmount}</span>
                          </div>
                          
                          {booking.status === 'confirmed' && (
                            <button 
                              onClick={() => handleCancelBooking(booking.id)}
                              className="text-[9px] tracking-widest uppercase text-red-400 hover:text-red-500 font-semibold border-b border-red-400 hover:border-red-500 pb-0.5"
                            >
                              Cancel Stay
                            </button>
                          )}
                        </div>

                      </div>

                    </div>
                  ))}
                </div>
              )}

            </div>
          </div>

          {/* RIGHT COLUMN: Preferences & Profile (5 columns) */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="space-y-4">
              <h2 className="text-xl font-display uppercase tracking-widest text-celestial-deep font-bold">
                PERSONALIZED SANCTUARY PREFERENCES
              </h2>

              <form onSubmit={handlePreferencesSubmit} className="bg-white border border-luxury-sand p-8 rounded-3xl space-y-6">
                
                {prefStatus.message && (
                  <div className={`p-4 rounded-xl flex items-center gap-3 text-xs tracking-wider uppercase font-medium ${
                    prefStatus.success ? 'bg-aurora-teal/10 border border-aurora-teal/30 text-aurora-teal' : 'bg-red-50 border border-red-200 text-red-500'
                  }`}>
                    {prefStatus.success ? <Check size={16} /> : <ShieldAlert size={16} />}
                    <span>{prefStatus.message}</span>
                  </div>
                )}

                {/* Account Details */}
                <div className="space-y-4">
                  <p className="text-[10px] tracking-[0.25em] uppercase text-luxury-gold font-bold border-b border-luxury-sand pb-1.5">ACCOUNT DETAILS</p>
                  
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] tracking-widest uppercase text-luxury-slate font-bold pl-1">FULL NAME</label>
                    <input 
                      type="text" 
                      value={prefName}
                      onChange={(e) => setPrefName(e.target.value)}
                      required
                      className="bg-luxury-sand/40 border border-luxury-sand text-celestial-deep rounded-xl px-4 py-2.5 text-xs font-sans focus:outline-none focus:border-luxury-gold"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] tracking-widest uppercase text-luxury-slate font-bold pl-1">PHONE NUMBER</label>
                    <input 
                      type="tel" 
                      value={prefPhone}
                      onChange={(e) => setPrefPhone(e.target.value)}
                      className="bg-luxury-sand/40 border border-luxury-sand text-celestial-deep rounded-xl px-4 py-2.5 text-xs font-sans focus:outline-none focus:border-luxury-gold"
                    />
                  </div>
                </div>

                {/* Lodging Prefs */}
                <div className="space-y-4 pt-2">
                  <p className="text-[10px] tracking-[0.25em] uppercase text-luxury-gold font-bold border-b border-luxury-sand pb-1.5">SANCTUARY SETTINGS</p>
                  
                  {/* Pillow Menu */}
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] tracking-widest uppercase text-luxury-slate font-bold pl-1">PILLOW PREFERENCE</label>
                    <select 
                      value={pillowMenu} 
                      onChange={(e) => setPillowMenu(e.target.value)}
                      className="bg-luxury-sand/40 border border-luxury-sand text-celestial-deep rounded-xl px-4 py-2.5 text-xs font-sans focus:outline-none focus:border-luxury-gold"
                    >
                      <option value="Memory Foam">Contoured Smart Memory Foam</option>
                      <option value="Down Feather">Organic Canadian Down Feather</option>
                      <option value="Buckwheat">Scandinavian Meditational Buckwheat</option>
                    </select>
                  </div>

                  {/* Dietary */}
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] tracking-widest uppercase text-luxury-slate font-bold pl-1">DIETARY PREREQUISITES</label>
                    <select 
                      value={dietary} 
                      onChange={(e) => setDietary(e.target.value)}
                      className="bg-luxury-sand/40 border border-luxury-sand text-celestial-deep rounded-xl px-4 py-2.5 text-xs font-sans focus:outline-none focus:border-luxury-gold"
                    >
                      <option value="None">No Dietary Restrictions</option>
                      <option value="Vegan">100% Plant-Based/Vegan</option>
                      <option value="Gluten Free">Gluten-Free Organic</option>
                      <option value="Keto">Keto High-Protein</option>
                    </select>
                  </div>

                  {/* Room temperature */}
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] tracking-widest uppercase text-luxury-slate font-bold pl-1">BEDROOM TEMPERATURE (°F)</label>
                    <select 
                      value={roomTemp} 
                      onChange={(e) => setRoomTemp(e.target.value)}
                      className="bg-luxury-sand/40 border border-luxury-sand text-celestial-deep rounded-xl px-4 py-2.5 text-xs font-sans focus:outline-none focus:border-luxury-gold"
                    >
                      <option value="68">Cool Stargazing (68°F)</option>
                      <option value="71">Bespoke Comfort (71°F)</option>
                      <option value="74">Warm Cabin Glow (74°F)</option>
                    </select>
                  </div>

                </div>

                <button 
                  type="submit"
                  className="w-full bg-celestial-night text-white hover:bg-black text-xs tracking-widest uppercase font-bold py-3.5 rounded-xl transition-all duration-300"
                >
                  Save Sanctuary Preferences
                </button>

              </form>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
