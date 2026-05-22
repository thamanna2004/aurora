import React from 'react';
import { Sparkles, ShieldAlert, ArrowRight } from 'lucide-react';

export default function BookingCTA({
  bookingRooms,
  roomId,
  setRoomId,
  checkIn,
  setCheckIn,
  checkOut,
  setCheckOut,
  guests,
  setGuests,
  specialRequests,
  setSpecialRequests,
  bookingStatus,
  isSubmitting,
  onSubmit,
}) {
  return (
    <section id="booking-section" className="section-enter booking-cta">
      <div className="booking-cta__grid">
        {/* Editorial panel — light contrast */}
        <div className="booking-cta__editorial">
          <div className="booking-cta__editorial-inner reveal">
            <span className="section-eyebrow text-aurora-rose">Reserve</span>
            <h2 className="booking-cta__title">
              Your stay,
              <span className="booking-cta__title-accent type-hero-accent text-aurora-rose block mt-2">
                your way
              </span>
            </h2>
            <p className="type-body text-luxury-slate mt-8 max-w-md !text-base">
              Select your property and dates. Bespoke preferences welcome—member rates apply when
              signed in.
            </p>
            <ul className="booking-cta__perks mt-12 space-y-4">
              {['Flexible check-in', 'Concierge preferences', 'Member exclusives'].map((perk) => (
                <li key={perk} className="flex items-center gap-3 type-display-sm text-luxury-slate">
                  <span className="booking-cta__perk-dot" />
                  {perk}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Form panel — dark contrast */}
        <div className="booking-cta__form-panel">
          <form onSubmit={onSubmit} className="booking-cta__form reveal-scale">
            {bookingStatus.message && (
              <div
                className={`booking-cta__alert ${
                  bookingStatus.success ? 'booking-cta__alert--success' : 'booking-cta__alert--error'
                }`}
                role="status"
              >
                {bookingStatus.success ? <Sparkles size={15} /> : <ShieldAlert size={15} />}
                <span>{bookingStatus.message}</span>
              </div>
            )}

            <div className="booking-cta__fields">
              <div className="booking-field booking-field--full">
                <label htmlFor="booking-property" className="booking-field__label">
                  Property
                </label>
                <select
                  id="booking-property"
                  value={roomId}
                  onChange={(e) => setRoomId(e.target.value)}
                  required
                  className="booking-field__input"
                >
                  <option value="" disabled>
                    Select a property
                  </option>
                  {bookingRooms.map((room) => (
                    <option key={room.id} value={room.id}>
                      {room.name} — ${room.price}/night
                    </option>
                  ))}
                </select>
              </div>

              <div className="booking-field">
                <label htmlFor="booking-checkin" className="booking-field__label">
                  Check-in
                </label>
                <input
                  id="booking-checkin"
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  required
                  min={new Date().toISOString().split('T')[0]}
                  className="booking-field__input"
                />
              </div>

              <div className="booking-field">
                <label htmlFor="booking-checkout" className="booking-field__label">
                  Check-out
                </label>
                <input
                  id="booking-checkout"
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  required
                  min={checkIn || new Date().toISOString().split('T')[0]}
                  className="booking-field__input"
                />
              </div>

              <div className="booking-field">
                <label htmlFor="booking-guests" className="booking-field__label">
                  Guests
                </label>
                <select
                  id="booking-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="booking-field__input"
                >
                  {[1, 2, 3, 4, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>

              <div className="booking-field booking-field--full">
                <label htmlFor="booking-requests" className="booking-field__label">
                  Special requests <span className="text-luxury-slate/60 normal-case tracking-normal">(optional)</span>
                </label>
                <textarea
                  id="booking-requests"
                  rows={2}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Pillow menu, dietary notes, late checkout..."
                  className="booking-field__input booking-field__textarea resize-none"
                />
              </div>
            </div>

            <button type="submit" disabled={isSubmitting} className="booking-cta__submit group">
              <span>{isSubmitting ? 'Processing…' : 'Request reservation'}</span>
              <ArrowRight
                size={16}
                className="transition-transform duration-500 group-hover:translate-x-1"
              />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
