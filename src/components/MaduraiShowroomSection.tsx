import { CalendarCheck, CheckCircle2, ChevronDown, ChevronUp, MapPin, ShieldCheck, Truck, Wrench } from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
  PINCODE_DIRECTORY,
  SHOWROOM_ADDRESS,
  SHOWROOM_MAPS_URL,
  SHOWROOM_SHORT,
  estimatePincodeDelivery,
} from '../data/catalog';
import { PincodeEstimate, ShowroomBooking } from '../types/furniture';

const PINCODE_GROUPS = ['Madurai City', 'Madurai District', 'Tamil Nadu & Puducherry'] as const;

export function MaduraiShowroomSection() {
  const [pincodeInput, setPincodeInput] = useState('625020');
  const [estimate, setEstimate] = useState<PincodeEstimate | null>(() =>
    estimatePincodeDelivery('625020'),
  );
  const [pincodeError, setPincodeError] = useState('');
  const [showAllPincodes, setShowAllPincodes] = useState(false);

  const [visitorName, setVisitorName] = useState('');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [visitDate, setVisitDate] = useState('2026-12-12');
  const [timeSlot, setTimeSlot] = useState('11:00 AM – 1:00 PM');
  const [interest, setInterest] = useState('Living Room & Custom Teak Sofas');
  const [bookingError, setBookingError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<ShowroomBooking | null>(null);

  const handleCheckPincode = (e: FormEvent) => {
    e.preventDefault();
    const res = estimatePincodeDelivery(pincodeInput);
    if (!res) {
      setPincodeError('Please enter a valid 6-digit Indian pincode (e.g., 625020).');
      setEstimate(null);
      return;
    }
    setPincodeError('');
    setEstimate(res);
  };

  const handleBookShowroom = (e: FormEvent) => {
    e.preventDefault();
    const cleanPhone = visitorPhone.replace(/\D/g, '');
    if (!visitorName.trim() || cleanPhone.length < 10) {
      setBookingError('Please enter your name and a valid 10-digit mobile number.');
      return;
    }
    setBookingError('');
    const id = 'WDR-VST-' + Math.floor(1000 + Math.random() * 9000);
    setConfirmedBooking({
      bookingId: id,
      name: visitorName.trim(),
      phone: cleanPhone.slice(-10),
      date: visitDate,
      timeSlot,
      interest,
    });
  };

  return (
    <section
      id="madurai-showroom"
      className="bg-[#E7E8D1] py-14 lg:py-18 border-t border-[#D5D7BE]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* 4-Column Trust Strip in Soft Muted Teal (#A7BEAE) tint */}
        <div className="rounded-2xl bg-[#A7BEAE]/30 border border-[#A7BEAE] p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-start gap-3.5">
              <div className="h-10 w-10 rounded-xl bg-[#3B6E6C] text-[#F7F7F0] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-base font-bold text-[#262422]">
                  100% Seasoned Teak &amp; Sheesham
                </h3>
                <p className="text-xs text-[#262422]/75 mt-1">
                  Kiln-dried Grade-A timber treated for lifelong termite and warp resistance.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="h-10 w-10 rounded-xl bg-[#B85042] text-[#F7F7F0] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-base font-bold text-[#262422]">
                  Custom Built in Madurai
                </h3>
                <p className="text-xs text-[#262422]/75 mt-1">
                  Handcrafted at our Avaniyapuram workshop with direct artisan oversight.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="h-10 w-10 rounded-xl bg-[#3B6E6C] text-[#F7F7F0] flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-base font-bold text-[#262422]">
                  Doorstep Delivery &amp; Setup
                </h3>
                <p className="text-xs text-[#262422]/75 mt-1">
                  Free delivery above ₹15,000 across Madurai &amp; TN; 10 km &amp; 5 km free radius on lower tiers.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="h-10 w-10 rounded-xl bg-[#B85042] text-[#F7F7F0] flex items-center justify-center shrink-0">
                <Wrench className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-base font-bold text-[#262422]">
                  5-Year Structural Warranty
                </h3>
                <p className="text-xs text-[#262422]/75 mt-1">
                  Guaranteed joinery, hardware, and polish protection backed by local service.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Pincode Estimator & Showroom Visit Booking Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Pincode Delivery Estimator */}
          <div className="lg:col-span-5 bg-[#F7F7F0] border border-[#D5D7BE] rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#B85042] mb-1.5">
                Madurai &amp; Tamil Nadu Logistics
              </p>
              <h2 className="font-serif text-2xl font-bold text-[#262422] mb-2">
                Check Pincode Delivery Window
              </h2>
              <p className="text-sm text-[#262422]/75 mb-5">
                Enter your pincode to see exact delivery times and complimentary assembly eligibility.
              </p>

              <form onSubmit={handleCheckPincode} className="flex gap-2.5 mb-3">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={pincodeInput}
                  onChange={(e) => setPincodeInput(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter any 6-digit Indian pincode"
                  aria-label="Enter 6-digit pincode"
                  className="flex-1 h-11 px-3.5 rounded-lg bg-[#E7E8D1]/55 border border-[#D5D7BE] text-sm font-medium tabular-nums text-[#262422] focus:outline-none focus:border-[#3B6E6C]"
                />
                <button
                  type="submit"
                  className="h-11 px-5 rounded-lg bg-[#3B6E6C] hover:bg-[#2F5957] text-[#F7F7F0] text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
                >
                  Check ETA
                </button>
              </form>

              {/* Quick Select Dropdown for All Madurai & TN Pincodes */}
              <div className="mb-3">
                <select
                  aria-label="Choose from all Madurai and Tamil Nadu pincodes"
                  value={
                    PINCODE_DIRECTORY.some((p) => p.pincode === pincodeInput) ? pincodeInput : ''
                  }
                  onChange={(e) => {
                    const pin = e.target.value;
                    if (!pin) return;
                    setPincodeInput(pin);
                    setPincodeError('');
                    setEstimate(estimatePincodeDelivery(pin));
                  }}
                  className="w-full h-10 px-3 rounded-lg bg-[#E7E8D1]/45 border border-[#D5D7BE] text-xs sm:text-sm font-medium text-[#262422] focus:outline-none focus:border-[#3B6E6C]"
                >
                  <option value="">Select from all {PINCODE_DIRECTORY.length} Madurai &amp; TN pincodes...</option>
                  {PINCODE_GROUPS.map((grp) => (
                    <optgroup key={grp} label={grp}>
                      {PINCODE_DIRECTORY.filter((entry) => entry.group === grp).map((entry) => (
                        <option key={entry.pincode} value={entry.pincode}>
                          {entry.pincode} — {entry.area}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[#262422]/65">Quick test:</span>
                  {['625020', '625001', '625005', '600001', '641001'].map((pin) => (
                    <button
                      key={pin}
                      type="button"
                      onClick={() => {
                        setPincodeInput(pin);
                        setPincodeError('');
                        setEstimate(estimatePincodeDelivery(pin));
                      }}
                      className="font-semibold tabular-nums text-[#3B6E6C] hover:text-[#B85042] underline"
                    >
                      {pin}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShowAllPincodes((v) => !v)}
                  className="inline-flex items-center gap-1 font-semibold text-[#B85042] hover:text-[#3B6E6C] transition-colors"
                >
                  <span>{showAllPincodes ? 'Hide all pincodes' : `All pincodes (${PINCODE_DIRECTORY.length})`}</span>
                  {showAllPincodes ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {showAllPincodes && (
                <div className="mb-4 max-h-56 overflow-y-auto rounded-xl bg-[#E7E8D1]/50 border border-[#D5D7BE] p-3 space-y-3">
                  {PINCODE_GROUPS.map((grp) => (
                    <div key={grp} className="space-y-1.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#B85042]">
                        {grp}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {PINCODE_DIRECTORY.filter((entry) => entry.group === grp).map((entry) => {
                          const active = pincodeInput === entry.pincode;
                          return (
                            <button
                              key={entry.pincode}
                              type="button"
                              onClick={() => {
                                setPincodeInput(entry.pincode);
                                setPincodeError('');
                                setEstimate(estimatePincodeDelivery(entry.pincode));
                              }}
                              className={`text-[11px] px-2 py-1 rounded-md border tabular-nums text-left transition-colors ${
                                active
                                  ? 'bg-[#3B6E6C] text-[#F7F7F0] border-[#3B6E6C]'
                                  : 'bg-[#F7F7F0] text-[#262422] border-[#D5D7BE] hover:border-[#3B6E6C]'
                              }`}
                            >
                              <span className="font-bold">{entry.pincode}</span> · {entry.area}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {pincodeError && (
                <p className="text-xs font-medium text-[#B85042] mb-3">{pincodeError}</p>
              )}

              {estimate && (
                <div className="rounded-xl bg-[#A7BEAE]/25 border border-[#A7BEAE] p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#262422]">{estimate.zoneLabel}</span>
                    <span className="text-xs font-semibold text-[#3B6E6C] tabular-nums">
                      PIN {estimate.pincode}
                    </span>
                  </div>
                  {(estimate.areaName || typeof estimate.distanceKm === 'number') && (
                    <p className="text-xs font-semibold text-[#3B6E6C] tabular-nums">
                      {estimate.areaName}
                      {typeof estimate.distanceKm === 'number'
                        ? ` · ${estimate.distanceKm} km from Madurai Shop`
                        : ''}
                    </p>
                  )}
                  <p className="text-xs sm:text-sm text-[#262422]/85 font-medium">
                    {estimate.deliveryWindow}
                  </p>
                  <p className="text-xs text-[#262422]/75">{estimate.assemblyInfo}</p>
                </div>
              )}
            </div>

            <div className="mt-6 pt-5 border-t border-[#D5D7BE] text-xs text-[#262422]/75">
              Showroom Dispatch Hub:{' '}
              <a
                href={SHOWROOM_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#3B6E6C] hover:text-[#B85042] underline underline-offset-2"
              >
                {SHOWROOM_ADDRESS}
              </a>
            </div>
          </div>

          {/* Madurai Showroom Visit Booking */}
          <div className="lg:col-span-7 bg-[#F7F7F0] border border-[#D5D7BE] rounded-2xl p-6 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#B85042] mb-1">
                  Experience Timber &amp; Fabrics in Person
                </p>
                <h2 className="font-serif text-2xl font-bold text-[#262422]">
                  Book a Madurai Showroom Visit
                </h2>
              </div>
              <span className="text-xs font-medium text-[#262422]/75 tabular-nums">
                Open Daily: 10:00 AM – 9:00 PM
              </span>
            </div>

            {confirmedBooking ? (
              <div className="rounded-xl bg-[#A7BEAE]/25 border border-[#3B6E6C] p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-[#3B6E6C]">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <h3 className="font-serif text-xl font-bold text-[#262422]">
                    Showroom Visit Confirmed
                  </h3>
                </div>
                <p className="text-sm text-[#262422]/85">
                  Thank you, <span className="font-semibold">{confirmedBooking.name}</span>. Our senior furniture specialist will have physical teakwood &amp; linen swatch boards ready for your walkthrough.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                  <div className="bg-[#F7F7F0] border border-[#D5D7BE] rounded-lg p-3">
                    <p className="text-[#262422]/60">Booking Reference</p>
                    <p className="font-bold text-[#262422] tabular-nums mt-0.5">
                      {confirmedBooking.bookingId}
                    </p>
                  </div>
                  <div className="bg-[#F7F7F0] border border-[#D5D7BE] rounded-lg p-3">
                    <p className="text-[#262422]/60">Scheduled Slot</p>
                    <p className="font-bold text-[#262422] mt-0.5">
                      {confirmedBooking.date} · {confirmedBooking.timeSlot}
                    </p>
                  </div>
                  <div className="bg-[#F7F7F0] border border-[#D5D7BE] rounded-lg p-3">
                    <p className="text-[#262422]/60">Location</p>
                    <a
                      href={SHOWROOM_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block font-bold text-[#3B6E6C] hover:text-[#B85042] underline underline-offset-2 mt-0.5"
                    >
                      {SHOWROOM_SHORT}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setConfirmedBooking(null)}
                  className="text-xs font-semibold text-[#B85042] underline pt-1"
                >
                  Book Another Slot
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookShowroom} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-xs font-semibold text-[#262422]">Your Name</span>
                    <input
                      type="text"
                      value={visitorName}
                      onChange={(e) => setVisitorName(e.target.value)}
                      placeholder="e.g., Karthik Sundaram"
                      className="mt-1 w-full h-10 px-3 rounded-lg bg-[#E7E8D1]/45 border border-[#D5D7BE] text-sm text-[#262422] focus:outline-none focus:border-[#3B6E6C]"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold text-[#262422]">Mobile Number</span>
                    <input
                      type="tel"
                      value={visitorPhone}
                      onChange={(e) => setVisitorPhone(e.target.value)}
                      placeholder="10-digit WhatsApp / phone"
                      className="mt-1 w-full h-10 px-3 rounded-lg bg-[#E7E8D1]/45 border border-[#D5D7BE] text-sm tabular-nums text-[#262422] focus:outline-none focus:border-[#3B6E6C]"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <label className="block">
                    <span className="text-xs font-semibold text-[#262422]">Preferred Date</span>
                    <input
                      type="date"
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      className="mt-1 w-full h-10 px-3 rounded-lg bg-[#E7E8D1]/45 border border-[#D5D7BE] text-sm text-[#262422] focus:outline-none focus:border-[#3B6E6C]"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold text-[#262422]">Time Slot</span>
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="mt-1 w-full h-10 px-3 rounded-lg bg-[#E7E8D1]/45 border border-[#D5D7BE] text-sm text-[#262422] focus:outline-none focus:border-[#3B6E6C]"
                    >
                      <option>11:00 AM – 1:00 PM</option>
                      <option>2:30 PM – 4:30 PM</option>
                      <option>5:00 PM – 9:00 PM</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold text-[#262422]">Primary Interest</span>
                    <select
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="mt-1 w-full h-10 px-3 rounded-lg bg-[#E7E8D1]/45 border border-[#D5D7BE] text-sm text-[#262422] focus:outline-none focus:border-[#3B6E6C]"
                    >
                      <option>Living Room &amp; Custom Teak Sofas</option>
                      <option>Chettinad Cots &amp; Wardrobes</option>
                      <option>Dining Sets &amp; Pooja Mandapam</option>
                      <option>Full Home Custom Consultation</option>
                    </select>
                  </label>
                </div>

                {bookingError && (
                  <p className="text-xs font-medium text-[#B85042]">{bookingError}</p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <p className="text-xs text-[#262422]/70">
                    Includes complimentary fabric sample kit &amp; custom floorplan review.
                  </p>
                  <button
                    type="submit"
                    className="h-11 px-6 rounded-lg bg-[#B85042] hover:bg-[#9D4236] text-[#F7F7F0] text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    <span>Confirm Showroom Visit</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
