import { useState, useMemo } from 'react';
import {
  Home,
  LayoutGrid,
  Wrench,
  MessageSquare,
  Phone,
  Clock,
  CalendarX,
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Star,
  ChevronRight,
  ShieldCheck,
  Smartphone,
  Maximize2,
  Search,
  X,
  BadgeCheck,
  IndianRupee,
  PhoneCall,
} from 'lucide-react';
import ApplianceLogo from './components/ApplianceLogo';
import BrandLogo from './components/BrandLogo';
import {
  APPLIANCE_CATEGORIES,
  REPAIR_ISSUES,
  COMPANY_INFO,
  INITIAL_DEMO_BOOKINGS,
} from './data/services';

function formatLocalISO(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getNextAvailableDates(count = 14) {
  const dates = [];
  const today = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const iso = formatLocalISO(d);
    const isFriday = d.getDay() === 5;
    dates.push({
      iso,
      dayShort: d.toLocaleDateString('en-IN', { weekday: 'short' }),
      dateNum: d.getDate(),
      monthShort: d.toLocaleDateString('en-IN', { month: 'short' }),
      isFriday,
    });
  }
  return dates;
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'services' | 'repair' | 'enquiry'
  const [frameMode, setFrameMode] = useState('phone'); // 'phone' | 'full'
  const [bookings, setBookings] = useState(INITIAL_DEMO_BOOKINGS);
  const [showBookingsDrawer, setShowBookingsDrawer] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Booking flow state
  const [bookingDraft, setBookingDraft] = useState(null);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Booking form fields
  const [customerName, setCustomerName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [description, setDescription] = useState('');
  const [formError, setFormError] = useState('');

  // Enquiry / Feedback state
  const [enquiryMode, setEnquiryMode] = useState('enquiry');
  const [enqSubmitted, setEnqSubmitted] = useState(false);
  const [rating, setRating] = useState(5);

  const calendarDays = useMemo(() => getNextAvailableDates(14), []);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return APPLIANCE_CATEGORIES;
    return APPLIANCE_CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.shortDesc.toLowerCase().includes(q) ||
        c.services.some((s) => s.toLowerCase().includes(q)) ||
        c.commonIssues.some((i) => i.toLowerCase().includes(q)),
    );
  }, [searchQuery]);

  const filteredRepairs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return REPAIR_ISSUES;
    return REPAIR_ISSUES.filter((r) => r.label.toLowerCase().includes(q));
  }, [searchQuery]);

  const openBookingForm = ({
    applianceId = 'ac',
    applianceName = 'Air Conditioners (AC)',
    serviceType = 'Service',
    issuePrefill = '',
  }) => {
    const firstValidDay = calendarDays.find((d) => !d.isFriday);
    setBookingDraft({ applianceId, applianceName, serviceType });
    setDescription(issuePrefill);
    setVisitDate(firstValidDay ? firstValidDay.iso : '');
    setFormError('');
    setConfirmedBooking(null);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!customerName.trim() || !mobile.trim() || !address.trim() || !visitDate) {
      setFormError('Please fill in your name, mobile number, address, and visit date.');
      return;
    }
    const chosen = new Date(visitDate + 'T00:00:00');
    if (chosen.getDay() === 5) {
      setFormError('Friday is a weekly holiday. Please select another working day.');
      return;
    }

    const newBooking = {
      ref: `SE-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: customerName.trim(),
      mobile: mobile.trim(),
      applianceName: bookingDraft.applianceName,
      serviceType: bookingDraft.serviceType,
      visitDate,
      address: address.trim(),
      description: description.trim() || `${bookingDraft.serviceType} requested`,
      status: 'Pending',
      visitCharge: COMPANY_INFO.visitCharge,
    };

    setBookings((prev) => [newBooking, ...prev]);
    setConfirmedBooking(newBooking);
    setBookingDraft(null);
  };

  const handleCancelBooking = (ref) => {
    setBookings((prev) =>
      prev.map((b) => (b.ref === ref ? { ...b, status: 'Cancelled' } : b)),
    );
  };

  const appShell = (
    <div className="flex flex-col h-full w-full bg-[#F6F5F1] text-[#16191D] relative overflow-hidden">
      {/* Top App Bar */}
      <header className="bg-[#183153] text-white px-4 py-3 flex items-center justify-between shrink-0 border-b border-[#11243E]">
        <div className="flex items-center gap-2.5">
          {bookingDraft || confirmedBooking || showBookingsDrawer ? (
            <button
              onClick={() => {
                setBookingDraft(null);
                setConfirmedBooking(null);
                setShowBookingsDrawer(false);
              }}
              className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded flex items-center justify-center cursor-pointer"
              aria-label="Go back"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          ) : (
            <BrandLogo className="w-9 h-9 shrink-0" variant="copper" />
          )}
          <div>
            <div className="font-bold text-sm leading-tight">
              {bookingDraft
                ? `Book ${bookingDraft.serviceType}`
                : confirmedBooking
                ? 'Booking Confirmed'
                : showBookingsDrawer
                ? 'My Bookings'
                : COMPANY_INFO.name}
            </div>
            <div className="text-[10px] font-mono-tech text-[#B8C7DC] uppercase tracking-wider">
              {bookingDraft || confirmedBooking || showBookingsDrawer
                ? 'Shaan Enterprises'
                : 'Appliance Service & Repair'}
            </div>
          </div>
        </div>

        {!bookingDraft && !confirmedBooking && (
          <button
            onClick={() => setShowBookingsDrawer(!showBookingsDrawer)}
            aria-label="Open my bookings"
            className="px-3 py-2 bg-white/10 hover:bg-white/20 rounded text-xs font-semibold flex items-center gap-1.5 cursor-pointer min-h-[36px]"
          >
            <ClipboardList className="w-3.5 h-3.5" />
            <span>Bookings ({bookings.length})</span>
          </button>
        )}
      </header>

      {/* Main Scrollable Content */}
      <main className="flex-1 overflow-y-auto no-scrollbar">
        {/* 1. MY BOOKINGS VIEW */}
        {showBookingsDrawer ? (
          <div className="p-4 space-y-3">
            <div className="bg-white border border-[#DEDAD0] rounded p-3.5 text-xs text-[#525866]">
              Demo booking history. New bookings start as <strong>Pending</strong> until
              confirmed by Shaan Enterprises.
            </div>
            {bookings.map((b) => (
              <div
                key={b.ref}
                className="bg-white border border-[#DEDAD0] rounded p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs font-semibold text-[#183153]">
                    {b.ref}
                  </span>
                  <span
                    className={`font-mono-tech text-[10px] uppercase px-2 py-0.5 rounded border ${
                      b.status === 'Confirmed'
                        ? 'bg-[#ECFDF5] text-[#065F46] border-[#A7F3D0]'
                        : b.status === 'Completed'
                        ? 'bg-[#EFF6FF] text-[#1E40AF] border-[#BFDBFE]'
                        : b.status === 'Cancelled'
                        ? 'bg-[#F3F4F6] text-[#4B5563] border-[#D1D5DB]'
                        : 'bg-[#FFF7ED] text-[#9A3412] border-[#FDBA74]'
                    }`}
                  >
                    {b.status}
                  </span>
                </div>
                <div>
                  <div className="font-bold text-sm text-[#16191D]">{b.applianceName}</div>
                  <div className="text-xs text-[#525866] mt-0.5">
                    {b.serviceType} · Visit Date:{' '}
                    <span className="font-mono-tech text-[#16191D]">{b.visitDate}</span>
                  </div>
                </div>
                <div className="text-xs text-[#525866] border-t border-[#EAE7DF] pt-2">
                  <div>{b.address}</div>
                  <div className="mt-1 font-mono-tech text-[11px] text-[#183153]">
                    Visit Charge: ₹{b.visitCharge} (Adjusted on repair)
                  </div>
                </div>
                {b.status === 'Pending' && (
                  <button
                    onClick={() => handleCancelBooking(b.ref)}
                    className="w-full py-2.5 border border-[#FCA5A5] text-[#B91C1C] hover:bg-[#FEF2F2] text-xs font-semibold rounded cursor-pointer"
                  >
                    Cancel Booking
                  </button>
                )}
              </div>
            ))}
          </div>
        ) : /* 2. BOOKING CONFIRMATION VIEW */
        confirmedBooking ? (
          <div className="p-4 space-y-4">
            <div className="bg-white border border-[#DEDAD0] rounded p-5 text-center space-y-2">
              <div className="w-12 h-12 bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] rounded flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="font-bold text-base text-[#16191D]">
                Visit Request Submitted
              </h2>
              <p className="text-xs text-[#525866]">
                Your booking has been logged with status <strong>Pending</strong>.
              </p>
              <div className="inline-block font-mono-tech text-xs font-semibold bg-[#F6F5F1] border border-[#DEDAD0] px-3 py-1 rounded text-[#183153]">
                REF: {confirmedBooking.ref}
              </div>
            </div>

            <div className="bg-white border border-[#DEDAD0] rounded p-4 space-y-2.5 text-xs">
              <div className="font-mono-tech uppercase tracking-wider text-[#525866] text-[10px]">
                Booking Summary
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#EAE7DF]">
                <span className="text-[#525866]">Customer</span>
                <span className="font-semibold">{confirmedBooking.customerName}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#EAE7DF]">
                <span className="text-[#525866]">Appliance</span>
                <span className="font-semibold">{confirmedBooking.applianceName}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#EAE7DF]">
                <span className="text-[#525866]">Type</span>
                <span className="font-semibold">{confirmedBooking.serviceType}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#EAE7DF]">
                <span className="text-[#525866]">Visit Date</span>
                <span className="font-mono-tech font-semibold">
                  {confirmedBooking.visitDate}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#EAE7DF]">
                <span className="text-[#525866]">Inspection Charge</span>
                <span className="font-mono-tech font-semibold text-[#183153]">
                  ₹{confirmedBooking.visitCharge}
                </span>
              </div>
              <div className="pt-1 text-[#525866]">
                <div className="mb-0.5">Home Address:</div>
                <div className="text-[#16191D] font-medium">
                  {confirmedBooking.address}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => {
                  setConfirmedBooking(null);
                  setShowBookingsDrawer(true);
                }}
                className="py-3 bg-[#183153] text-white text-xs font-semibold rounded cursor-pointer"
              >
                View My Bookings
              </button>
              <button
                onClick={() => {
                  setConfirmedBooking(null);
                  setActiveTab('home');
                }}
                className="py-3 bg-white border border-[#C9C3B8] text-[#16191D] text-xs font-semibold rounded cursor-pointer"
              >
                Back to Home
              </button>
            </div>
          </div>
        ) : /* 3. BOOKING FORM VIEW */
        bookingDraft ? (
          <form onSubmit={handleBookingSubmit} className="p-4 space-y-4">
            <div className="bg-white border border-[#DEDAD0] rounded p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 bg-[#FAF9F6] border border-[#E6E2D8] rounded flex items-center justify-center shrink-0 p-1">
                  <ApplianceLogo id={bookingDraft.applianceId} className="w-9 h-9" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono-tech text-[10px] uppercase text-[#C2512D] font-semibold">
                    {bookingDraft.serviceType} Request
                  </div>
                  <div className="font-bold text-sm text-[#16191D] truncate">
                    {bookingDraft.applianceName}
                  </div>
                </div>
              </div>
              <span className="font-mono-tech text-xs bg-[#F6F5F1] border border-[#DEDAD0] px-2.5 py-1 rounded text-[#183153] font-semibold shrink-0">
                ₹450 Visit
              </span>
            </div>

            <div className="bg-white border border-[#DEDAD0] rounded p-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#3D434E] mb-1">
                  Customer Name *
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter full name"
                  className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#D5D0C5] rounded focus:outline-none focus:border-[#183153]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-[#3D434E] mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="10-digit mobile"
                    className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#D5D0C5] rounded focus:outline-none focus:border-[#183153]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3D434E] mb-1">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#D5D0C5] rounded focus:outline-none focus:border-[#183153]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3D434E] mb-1">
                  Complete Home Address *
                </label>
                <textarea
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Flat/House No, Building, Street, Landmark"
                  className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#D5D0C5] rounded focus:outline-none focus:border-[#183153]"
                />
              </div>

              {/* Date Picker with Fridays Disabled */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-[#3D434E]">
                    Preferred Visit Date *
                  </label>
                  <span className="font-mono-tech text-[10px] text-[#C2512D]">
                    Fri Closed
                  </span>
                </div>
                <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
                  {calendarDays.map((d) => {
                    const selected = visitDate === d.iso;
                    return (
                      <button
                        type="button"
                        key={d.iso}
                        disabled={d.isFriday}
                        onClick={() => setVisitDate(d.iso)}
                        className={`shrink-0 w-14 py-2.5 rounded border text-center transition-colors ${
                          d.isFriday
                            ? 'bg-[#F3F4F6] border-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed line-through'
                            : selected
                            ? 'bg-[#183153] border-[#183153] text-white cursor-pointer'
                            : 'bg-[#FAF9F6] border-[#D5D0C5] text-[#16191D] hover:border-[#183153] cursor-pointer'
                        }`}
                      >
                        <div className="text-[10px] uppercase font-mono-tech">
                          {d.dayShort}
                        </div>
                        <div className="text-sm font-bold leading-tight mt-0.5">
                          {d.dateNum}
                        </div>
                        <div className="text-[9px] opacity-80">{d.monthShort}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3D434E] mb-1">
                  Problem or Service Description
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the issue or service needed..."
                  className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#D5D0C5] rounded focus:outline-none focus:border-[#183153]"
                />
              </div>
            </div>

            <div className="bg-[#FFF7ED] border border-[#FDBA74] rounded p-3.5 text-xs text-[#7C2D12] space-y-1">
              <div className="font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#C2512D]" />
                ₹450 Home Visit &amp; Adjustment Policy
              </div>
              <p className="leading-relaxed">
                ₹450 covers home visit &amp; inspection. It is <strong>adjusted</strong>{' '}
                against your total service bill if you proceed, and non-refundable if you
                decline after inspection.
              </p>
            </div>

            {formError && (
              <div className="bg-[#FEF2F2] border border-[#FCA5A5] text-[#991B1B] rounded px-3 py-2.5 text-xs">
                {formError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 bg-[#C2512D] hover:bg-[#A94322] text-white text-sm font-bold rounded transition-colors cursor-pointer"
            >
              Confirm Home Visit Request
            </button>
          </form>
        ) : (
          /* 4. MAIN 4-TAB SCREENS */
          <>
            {activeTab === 'home' && (
              <div className="p-4 space-y-4">
                {/* Accessible Quick Search Bar */}
                <div className="relative">
                  <Search className="w-4 h-4 text-[#525866] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search AC, fridge, geyser, not cooling..."
                    aria-label="Search appliances or issues"
                    className="w-full pl-9 pr-9 py-2.5 bg-white border border-[#D5D0C5] rounded text-xs text-[#16191D] placeholder-[#6B7280] focus:outline-none focus:border-[#183153]"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#525866] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {searchQuery.trim() ? (
                  <div className="space-y-2.5">
                    <div className="text-xs font-semibold text-[#525866]">
                      Matching Appliances ({filteredServices.length})
                    </div>
                    {filteredServices.length === 0 ? (
                      <div className="bg-white border border-[#DEDAD0] rounded p-4 text-xs text-[#525866] text-center">
                        No matching appliance found. Try &quot;AC&quot;, &quot;TV&quot;, or
                        &quot;Washing&quot;.
                      </div>
                    ) : (
                      filteredServices.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() =>
                            openBookingForm({
                              applianceId: cat.id,
                              applianceName: cat.name,
                              serviceType: 'Service',
                            })
                          }
                          className="w-full bg-white border border-[#DEDAD0] hover:border-[#183153] rounded p-3 flex items-center justify-between gap-3 text-left cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-10 h-10 bg-[#FAF9F6] border border-[#E6E2D8] rounded flex items-center justify-center shrink-0">
                              <ApplianceLogo id={cat.id} className="w-8 h-8" />
                            </div>
                            <div className="min-w-0">
                              <div className="font-bold text-xs text-[#16191D] truncate">
                                {cat.name}
                              </div>
                              <div className="text-[11px] text-[#525866] truncate">
                                {cat.baseEstimate}
                              </div>
                            </div>
                          </div>
                          <span className="px-2.5 py-1.5 bg-[#183153] text-white text-[11px] font-semibold rounded shrink-0">
                            Book
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                ) : (
                  <>
                    {/* Welcome Banner */}
                    <div className="bg-[#183153] text-white rounded-md p-4 space-y-3 border border-[#11243E]">
                      <div className="flex items-center justify-between">
                        <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#E58A68]">
                          Doorstep Technicians
                        </span>
                        <span className="font-mono-tech text-[10px] bg-white/10 px-2 py-0.5 rounded">
                          ₹450 Visit
                        </span>
                      </div>
                      <h1 className="font-bold text-lg leading-snug">
                        Fast, honest home appliance service &amp; repair.
                      </h1>
                      <p className="text-xs text-[#C7D3E3] leading-relaxed">
                        Book a technician in 30 seconds. Your ₹450 inspection fee is
                        100% adjusted in the final repair bill.
                      </p>
                      <div className="grid grid-cols-2 gap-2 pt-0.5">
                        <button
                          onClick={() => openBookingForm({})}
                          className="py-2.5 bg-[#C2512D] hover:bg-[#A94322] text-white text-xs font-bold rounded transition-colors cursor-pointer"
                        >
                          Book a Service
                        </button>
                        <a
                          href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                          className="py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold rounded transition-colors flex items-center justify-center gap-1.5"
                        >
                          <PhoneCall className="w-3.5 h-3.5" />
                          Call Support
                        </a>
                      </div>
                    </div>

                    {/* Trust & Clarity Strip */}
                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-white border border-[#DEDAD0] rounded p-2.5 text-center">
                        <IndianRupee className="w-4 h-4 text-[#C2512D] mx-auto mb-1" />
                        <div className="text-[11px] font-bold text-[#16191D]">₹450 Adjusted</div>
                        <div className="text-[9px] text-[#525866]">In final bill</div>
                      </div>
                      <div className="bg-white border border-[#DEDAD0] rounded p-2.5 text-center">
                        <BadgeCheck className="w-4 h-4 text-[#183153] mx-auto mb-1" />
                        <div className="text-[11px] font-bold text-[#16191D]">Skilled Techs</div>
                        <div className="text-[9px] text-[#525866]">10+ appliances</div>
                      </div>
                      <div className="bg-white border border-[#DEDAD0] rounded p-2.5 text-center">
                        <ShieldCheck className="w-4 h-4 text-[#065F46] mx-auto mb-1" />
                        <div className="text-[11px] font-bold text-[#16191D]">Part Approval</div>
                        <div className="text-[9px] text-[#525866]">Upfront quotes</div>
                      </div>
                    </div>

                    {/* Popular Categories with Custom Appliance Logos */}
                    <div>
                      <div className="flex items-center justify-between mb-2.5">
                        <h2 className="font-bold text-sm text-[#16191D]">
                          Choose Your Appliance
                        </h2>
                        <button
                          onClick={() => setActiveTab('services')}
                          className="text-xs font-semibold text-[#183153] flex items-center gap-0.5 cursor-pointer py-1"
                        >
                          View all 10 <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5">
                        {APPLIANCE_CATEGORIES.slice(0, 6).map((cat) => (
                          <button
                            key={cat.id}
                            onClick={() =>
                              openBookingForm({
                                applianceId: cat.id,
                                applianceName: cat.name,
                                serviceType: 'Service',
                              })
                            }
                            className="bg-white border border-[#DEDAD0] hover:border-[#183153] rounded p-3 flex items-center gap-2.5 text-left transition-colors cursor-pointer min-h-[64px]"
                          >
                            <div className="w-11 h-11 bg-[#FAF9F6] border border-[#E6E2D8] rounded flex items-center justify-center shrink-0">
                              <ApplianceLogo id={cat.id} className="w-9 h-9" />
                            </div>
                            <div className="min-w-0">
                              <div className="font-bold text-xs text-[#16191D] leading-tight line-clamp-2">
                                {cat.name}
                              </div>
                              <div className="font-mono-tech text-[10px] text-[#525866] mt-0.5">
                                {cat.baseEstimate}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* One-Tap Quick Faults */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h2 className="font-bold text-sm text-[#16191D]">
                          Common Urgent Issues
                        </h2>
                        <button
                          onClick={() => setActiveTab('repair')}
                          className="text-xs font-semibold text-[#C2512D] flex items-center gap-0.5 cursor-pointer py-1"
                        >
                          All faults <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                        {REPAIR_ISSUES.slice(0, 4).map((issue) => {
                          const cat = APPLIANCE_CATEGORIES.find(
                            (c) => c.id === issue.applianceId,
                          );
                          return (
                            <button
                              key={issue.id}
                              onClick={() =>
                                openBookingForm({
                                  applianceId: issue.applianceId,
                                  applianceName: cat?.name || 'Appliance',
                                  serviceType: 'Repair',
                                  issuePrefill: issue.label,
                                })
                              }
                              className="shrink-0 w-44 bg-white border border-[#DEDAD0] hover:border-[#C2512D] rounded p-3 text-left space-y-2 cursor-pointer"
                            >
                              <div className="flex items-center justify-between">
                                <ApplianceLogo id={issue.applianceId} className="w-7 h-7" />
                                <span className="font-mono-tech text-[9px] text-[#C2512D] font-semibold uppercase">
                                  Repair
                                </span>
                              </div>
                              <div className="font-semibold text-xs text-[#16191D] line-clamp-2 leading-snug">
                                {issue.label}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* About & Support */}
                    <div className="bg-white border border-[#DEDAD0] rounded p-4 space-y-2 text-xs">
                      <div className="font-bold text-[#16191D]">
                        {COMPANY_INFO.name} · Working Hours
                      </div>
                      <div className="space-y-1.5 text-[11px] text-[#3D434E]">
                        <div className="flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 text-[#183153]" />
                          <span>
                            {COMPANY_INFO.workingDays} · {COMPANY_INFO.hours}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[#C2512D] font-medium">
                          <CalendarX className="w-3.5 h-3.5" />
                          <span>{COMPANY_INFO.holiday}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-3.5 h-3.5 text-[#183153]" />
                          <span>{COMPANY_INFO.phone}</span>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {activeTab === 'services' && (
              <div className="p-4 space-y-3">
                <div>
                  <h2 className="font-bold text-base text-[#16191D]">
                    Appliance Services
                  </h2>
                  <p className="text-xs text-[#525866]">
                    Select a category to schedule a home visit.
                  </p>
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 text-[#525866] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter categories..."
                    aria-label="Filter appliance categories"
                    className="w-full pl-9 pr-3 py-2 bg-white border border-[#D5D0C5] rounded text-xs"
                  />
                </div>

                {filteredServices.map((cat) => (
                  <div
                    key={cat.id}
                    className="bg-white border border-[#DEDAD0] rounded p-4 space-y-3"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 bg-[#FAF9F6] border border-[#DEDAD0] rounded flex items-center justify-center shrink-0">
                        <ApplianceLogo id={cat.id} className="w-10 h-10" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-bold text-sm text-[#16191D] truncate">
                            {cat.name}
                          </h3>
                          <span className="font-mono-tech text-[10px] text-[#183153] bg-[#F6F5F1] border border-[#DEDAD0] px-2 py-0.5 rounded shrink-0">
                            {cat.baseEstimate}
                          </span>
                        </div>
                        <p className="text-xs text-[#525866] mt-1 leading-relaxed">
                          {cat.shortDesc}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.services.map((s) => (
                        <span
                          key={s}
                          className="text-[10px] bg-[#FAF9F6] border border-[#E6E2D8] px-2 py-0.5 rounded text-[#3D434E]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() =>
                        openBookingForm({
                          applianceId: cat.id,
                          applianceName: cat.name,
                          serviceType: 'Service',
                        })
                      }
                      className="w-full py-2.5 bg-[#183153] hover:bg-[#11243E] text-white text-xs font-semibold rounded transition-colors cursor-pointer"
                    >
                      Book Now
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'repair' && (
              <div className="p-4 space-y-3">
                <div>
                  <h2 className="font-bold text-base text-[#16191D]">
                    Repair &amp; Maintenance
                  </h2>
                  <p className="text-xs text-[#525866]">
                    Tap an issue below for a ₹450 technician inspection.
                  </p>
                </div>

                <div className="bg-[#FFF7ED] border border-[#FDBA74] rounded p-3 text-xs text-[#7C2D12]">
                  <strong>₹450 Inspection Charge:</strong> Adjusted in your final repair
                  bill if you proceed. Spare parts are billed separately after approval.
                </div>

                <div className="space-y-2.5">
                  {filteredRepairs.map((issue) => {
                    const cat = APPLIANCE_CATEGORIES.find(
                      (c) => c.id === issue.applianceId,
                    );
                    return (
                      <div
                        key={issue.id}
                        className="bg-white border border-[#DEDAD0] rounded p-3.5 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-11 h-11 bg-[#FAF9F6] border border-[#DEDAD0] rounded flex items-center justify-center shrink-0">
                            <ApplianceLogo id={issue.applianceId} className="w-9 h-9" />
                          </div>
                          <div className="min-w-0">
                            <div className="font-semibold text-xs text-[#16191D] leading-snug">
                              {issue.label}
                            </div>
                            <div className="text-[11px] text-[#525866] mt-0.5">
                              {cat?.name}
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() =>
                            openBookingForm({
                              applianceId: issue.applianceId,
                              applianceName: cat?.name || 'Appliance',
                              serviceType: 'Repair',
                              issuePrefill: issue.label,
                            })
                          }
                          className="shrink-0 px-3.5 py-2 bg-[#C2512D] hover:bg-[#A94322] text-white text-xs font-semibold rounded cursor-pointer"
                        >
                          Book
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'enquiry' && (
              <div className="p-4 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="font-bold text-base text-[#16191D]">
                      Feedback &amp; Enquiry
                    </h2>
                    <p className="text-xs text-[#525866]">
                      No login needed to ask or rate.
                    </p>
                  </div>
                  <a
                    href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                    className="px-3 py-2 bg-[#183153] text-white text-xs font-semibold rounded inline-flex items-center gap-1.5 shrink-0"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call
                  </a>
                </div>

                <div className="grid grid-cols-2 border border-[#D5D0C5] rounded bg-white p-1">
                  <button
                    onClick={() => {
                      setEnquiryMode('enquiry');
                      setEnqSubmitted(false);
                    }}
                    className={`py-2 text-xs font-semibold rounded-xs cursor-pointer ${
                      enquiryMode === 'enquiry'
                        ? 'bg-[#183153] text-white'
                        : 'text-[#525866]'
                    }`}
                  >
                    General Enquiry
                  </button>
                  <button
                    onClick={() => {
                      setEnquiryMode('feedback');
                      setEnqSubmitted(false);
                    }}
                    className={`py-2 text-xs font-semibold rounded-xs cursor-pointer ${
                      enquiryMode === 'feedback'
                        ? 'bg-[#183153] text-white'
                        : 'text-[#525866]'
                    }`}
                  >
                    Rate &amp; Feedback
                  </button>
                </div>

                {enqSubmitted ? (
                  <div className="bg-white border border-[#DEDAD0] rounded p-5 text-center space-y-2">
                    <CheckCircle2 className="w-8 h-8 text-[#065F46] mx-auto" />
                    <div className="font-bold text-sm text-[#16191D]">Thank You!</div>
                    <p className="text-xs text-[#525866]">
                      Your {enquiryMode} has been recorded for Shaan Enterprises (demo).
                    </p>
                    <button
                      onClick={() => setEnqSubmitted(false)}
                      className="mt-2 px-4 py-2 bg-[#183153] text-white text-xs font-semibold rounded cursor-pointer"
                    >
                      Submit Another
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setEnqSubmitted(true);
                    }}
                    className="bg-white border border-[#DEDAD0] rounded p-4 space-y-3"
                  >
                    <div>
                      <label className="block text-xs font-semibold text-[#3D434E] mb-1">
                        Your Name *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="Enter name"
                        className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#D5D0C5] rounded"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#3D434E] mb-1">
                        Mobile Number {enquiryMode === 'enquiry' ? '*' : '(Optional)'}
                      </label>
                      <input
                        required={enquiryMode === 'enquiry'}
                        type="tel"
                        placeholder="10-digit mobile"
                        className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#D5D0C5] rounded"
                      />
                    </div>

                    {enquiryMode === 'enquiry' ? (
                      <div>
                        <label className="block text-xs font-semibold text-[#3D434E] mb-1">
                          Enquiry Type
                        </label>
                        <select className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#D5D0C5] rounded">
                          <option>Service Availability</option>
                          <option>Pricing &amp; Spare Parts</option>
                          <option>Existing Booking Query</option>
                          <option>Suggestion / Complaint</option>
                        </select>
                      </div>
                    ) : (
                      <div>
                        <label className="block text-xs font-semibold text-[#3D434E] mb-1">
                          Rating
                        </label>
                        <div className="flex gap-2">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <button
                              type="button"
                              key={n}
                              aria-label={`Rate ${n} stars`}
                              onClick={() => setRating(n)}
                              className="p-2 border border-[#DEDAD0] rounded bg-[#FAF9F6] cursor-pointer"
                            >
                              <Star
                                className={`w-5 h-5 ${
                                  n <= rating
                                    ? 'fill-[#D97706] text-[#D97706]'
                                    : 'text-[#9CA3AF]'
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-semibold text-[#3D434E] mb-1">
                        Message *
                      </label>
                      <textarea
                        required
                        rows={3}
                        placeholder={
                          enquiryMode === 'enquiry'
                            ? 'Write your question or enquiry...'
                            : 'Share your experience with our technician...'
                        }
                        className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#D5D0C5] rounded"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-[#183153] hover:bg-[#11243E] text-white text-xs font-bold rounded cursor-pointer"
                    >
                      {enquiryMode === 'enquiry' ? 'Send Enquiry' : 'Submit Feedback'}
                    </button>
                  </form>
                )}
              </div>
            )}
          </>
        )}
      </main>

      {/* 4-Tab Bottom Navigation Bar */}
      <nav
        aria-label="Primary bottom navigation"
        className="bg-white border-t border-[#DEDAD0] grid grid-cols-4 shrink-0"
      >
        {[
          { id: 'home', label: 'Home', icon: Home },
          { id: 'services', label: 'Services', icon: LayoutGrid },
          { id: 'repair', label: 'Repair', icon: Wrench },
          { id: 'enquiry', label: 'Enquiry', icon: MessageSquare },
        ].map((tab) => {
          const Icon = tab.icon;
          const active =
            activeTab === tab.id &&
            !bookingDraft &&
            !confirmedBooking &&
            !showBookingsDrawer;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setBookingDraft(null);
                setConfirmedBooking(null);
                setShowBookingsDrawer(false);
                setActiveTab(tab.id);
              }}
              className={`py-2.5 flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors min-h-[56px] ${
                active
                  ? 'text-[#C2512D] border-t-2 border-[#C2512D]'
                  : 'text-[#525866] hover:text-[#16191D] border-t-2 border-transparent'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[11px] font-semibold">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#ECEAE3] flex flex-col">
      {/* Desktop Demo Bar */}
      <div className="hidden md:flex items-center justify-between px-6 py-2.5 bg-[#16191D] text-[#D1D5DB] text-xs border-b border-[#2D323B]">
        <div className="flex items-center gap-2 font-mono-tech">
          <Smartphone className="w-4 h-4 text-[#E58A68]" />
          <span>Shaan Enterprises — Mobile Application Interactive Demo</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFrameMode(frameMode === 'phone' ? 'full' : 'phone')}
            className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded text-white font-medium flex items-center gap-1.5 cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>{frameMode === 'phone' ? 'Full Width View' : 'Phone Frame View'}</span>
          </button>
        </div>
      </div>

      {/* App Container */}
      <div className="flex-1 flex items-center justify-center md:p-6">
        {frameMode === 'phone' ? (
          <div className="w-full h-screen md:w-[390px] md:h-[780px] md:rounded-[28px] md:border-[8px] md:border-[#1E2229] md:shadow-2xl overflow-hidden bg-[#F6F5F1]">
            {appShell}
          </div>
        ) : (
          <div className="w-full max-w-md h-screen md:h-[820px] border border-[#D5D0C5] rounded-md overflow-hidden bg-[#F6F5F1]">
            {appShell}
          </div>
        )}
      </div>
    </div>
  );
}
