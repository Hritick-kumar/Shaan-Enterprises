import { useState, useMemo } from 'react';
import {
  Home,
  Wrench,
  ShoppingBag,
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
  MapPin,
  Store,
  PhoneCall,
} from 'lucide-react';
import ApplianceLogo from './components/ApplianceLogo';
import BrandLogo from './components/BrandLogo';
import MotionShowcase from './components/MotionShowcase';
import {
  APPLIANCE_CATEGORIES,
  REPAIR_ISSUES,
  PRODUCTS_CATALOG,
  SERVICE_AREAS,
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
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'services' | 'products' | 'enquiry'
  const [serviceSubTab, setServiceSubTab] = useState('service'); // 'service' | 'repair'
  const [frameMode, setFrameMode] = useState('phone'); // 'phone' | 'full'
  const [bookings, setBookings] = useState(INITIAL_DEMO_BOOKINGS);
  const [showBookingsDrawer, setShowBookingsDrawer] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState('Dehradun');

  // Booking flow state
  const [bookingDraft, setBookingDraft] = useState(null);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Booking form fields
  const [bookingMode, setBookingMode] = useState('Home Visit'); // 'Home Visit' | 'Repair at Shop'
  const [customerName, setCustomerName] = useState('');
  const [mobile, setMobile] = useState('');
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

  const openBookingForm = ({
    applianceId = 'ac',
    applianceName = 'Air Conditioners (AC)',
    serviceType = 'Service',
    issuePrefill = '',
    mode = 'Home Visit',
  }) => {
    const firstValidDay = calendarDays.find((d) => !d.isFriday);
    setBookingDraft({ applianceId, applianceName, serviceType });
    setBookingMode(mode);
    setDescription(issuePrefill);
    setVisitDate(firstValidDay ? firstValidDay.iso : '');
    setFormError('');
    setConfirmedBooking(null);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (
      !customerName.trim() ||
      !mobile.trim() ||
      (bookingMode === 'Home Visit' && !address.trim()) ||
      !visitDate
    ) {
      setFormError('Please fill in your name, mobile number, area/address, and date.');
      return;
    }
    const chosen = new Date(visitDate + 'T00:00:00');
    if (chosen.getDay() === 5) {
      setFormError('Friday is a weekly off. Please select Saturday–Thursday.');
      return;
    }

    const newBooking = {
      ref: `SC-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: customerName.trim(),
      mobile: mobile.trim(),
      area: selectedArea,
      bookingMode,
      applianceName: bookingDraft.applianceName,
      serviceType: bookingDraft.serviceType,
      visitDate,
      address:
        bookingMode === 'Repair at Shop'
          ? 'Drop-off at Shaan Enterprises Workshop'
          : `${address.trim()}, ${selectedArea}`,
      description: description.trim() || `${bookingDraft.serviceType} requested`,
      status: 'Pending',
      visitCharge: bookingMode === 'Home Visit' ? COMPANY_INFO.visitCharge : 0,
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
    <div className="flex flex-col h-full w-full bg-[#F7F5F0] text-[#14181F] relative overflow-hidden">
      {/* Top App Bar */}
      <header className="bg-[#0F1F38] text-white px-4 py-3 flex items-center justify-between shrink-0 border-b border-[#1D3254]">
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
                : COMPANY_INFO.brandName}
            </div>
            <div className="text-[10px] font-mono-tech text-[#E3A857] uppercase tracking-wider">
              {bookingDraft || confirmedBooking || showBookingsDrawer
                ? 'Shaan Enterprises'
                : 'by Shaan Enterprises'}
            </div>
          </div>
        </div>

        {!bookingDraft && !confirmedBooking && (
          <button
            onClick={() => setShowBookingsDrawer(!showBookingsDrawer)}
            aria-label="Open my bookings"
            className="px-3 py-2 bg-white/10 hover:bg-white/20 rounded text-xs font-semibold flex items-center gap-1.5 cursor-pointer min-h-[36px]"
          >
            <ClipboardList className="w-3.5 h-3.5 text-[#E3A857]" />
            <span>Bookings ({bookings.length})</span>
          </button>
        )}
      </header>

      {/* Main Scrollable Content */}
      <main className="flex-1 overflow-y-auto no-scrollbar">
        {/* 1. MY BOOKINGS VIEW */}
        {showBookingsDrawer ? (
          <div className="p-4 space-y-3">
            <div className="bg-white border border-[#DFDBD0] rounded p-3.5 text-xs text-[#555D6B]">
              Booking history for <strong>Shaan Care</strong>. New bookings start as{' '}
              <strong>Pending</strong>.
            </div>
            {bookings.map((b) => (
              <div
                key={b.ref}
                className="bg-white border border-[#DFDBD0] rounded p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs font-semibold text-[#0F1F38]">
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
                  <div className="font-bold text-sm text-[#0F1F38]">{b.applianceName}</div>
                  <div className="text-xs text-[#555D6B] mt-0.5">
                    {b.bookingMode} · {b.area} ·{' '}
                    <span className="font-mono-tech text-[#0F1F38]">{b.visitDate}</span>
                  </div>
                </div>
                <div className="text-xs text-[#555D6B] border-t border-[#EAE7DF] pt-2">
                  <div>{b.address}</div>
                  <div className="mt-1 font-mono-tech text-[11px] text-[#B85028] font-medium">
                    {b.visitCharge > 0
                      ? `Visit Charge: ₹${b.visitCharge} (Non-refundable · Adjusted on repair)`
                      : 'Shop Drop-off (No Home Visit Fee)'}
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
            <div className="bg-white border border-[#DFDBD0] rounded p-5 text-center space-y-2">
              <div className="w-12 h-12 bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] rounded flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="font-display text-xl text-[#0F1F38]">
                Booking Confirmed
              </h2>
              <p className="text-xs text-[#555D6B]">
                Your {confirmedBooking.bookingMode.toLowerCase()} request is logged as{' '}
                <strong>Pending</strong>.
              </p>
              <div className="inline-block font-mono-tech text-xs font-semibold bg-[#F7F5F0] border border-[#DFDBD0] px-3 py-1 rounded text-[#0F1F38]">
                REF: {confirmedBooking.ref}
              </div>
            </div>

            <div className="bg-white border border-[#DFDBD0] rounded p-4 space-y-2.5 text-xs">
              <div className="font-mono-tech uppercase tracking-wider text-[#555D6B] text-[10px]">
                Booking Summary
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#EAE7DF]">
                <span className="text-[#555D6B]">Customer</span>
                <span className="font-semibold">{confirmedBooking.customerName}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#EAE7DF]">
                <span className="text-[#555D6B]">Mode &amp; Area</span>
                <span className="font-semibold">
                  {confirmedBooking.bookingMode} · {confirmedBooking.area}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#EAE7DF]">
                <span className="text-[#555D6B]">Item / Service</span>
                <span className="font-semibold">{confirmedBooking.applianceName}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#EAE7DF]">
                <span className="text-[#555D6B]">Preferred Date</span>
                <span className="font-mono-tech font-semibold">
                  {confirmedBooking.visitDate}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#EAE7DF]">
                <span className="text-[#555D6B]">Visiting Charge</span>
                <span className="font-mono-tech font-semibold text-[#B85028]">
                  {confirmedBooking.visitCharge > 0
                    ? `₹${confirmedBooking.visitCharge} (Non-refundable)`
                    : '₹0 (At Shop)'}
                </span>
              </div>
              <div className="pt-1 text-[#555D6B]">
                <div className="mb-0.5">Location:</div>
                <div className="text-[#0F1F38] font-medium">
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
                className="py-3 bg-[#0F1F38] text-white text-xs font-semibold rounded cursor-pointer"
              >
                View My Bookings
              </button>
              <button
                onClick={() => {
                  setConfirmedBooking(null);
                  setActiveTab('home');
                }}
                className="py-3 bg-white border border-[#C9C3B8] text-[#0F1F38] text-xs font-semibold rounded cursor-pointer"
              >
                Back to Home
              </button>
            </div>
          </div>
        ) : /* 3. BOOKING FORM VIEW */
        bookingDraft ? (
          <form onSubmit={handleBookingSubmit} className="p-4 space-y-4">
            <div className="bg-white border border-[#DFDBD0] rounded p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 bg-[#FAF9F6] border border-[#E6E2D8] rounded flex items-center justify-center shrink-0 p-1">
                  <ApplianceLogo id={bookingDraft.applianceId} className="w-9 h-9" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono-tech text-[10px] uppercase text-[#B85028] font-semibold">
                    {bookingDraft.serviceType}
                  </div>
                  <div className="font-bold text-sm text-[#0F1F38] truncate">
                    {bookingDraft.applianceName}
                  </div>
                </div>
              </div>
              <span className="font-mono-tech text-xs bg-[#F7F5F0] border border-[#DFDBD0] px-2.5 py-1 rounded text-[#0F1F38] font-semibold shrink-0">
                {bookingMode === 'Home Visit' ? '₹450 Visit' : 'At Shop'}
              </span>
            </div>

            {/* Booking Mode Switch: Online Home Visit vs Book Repair at Shop */}
            <div className="bg-white border border-[#DFDBD0] rounded p-3 space-y-2">
              <div className="text-xs font-semibold text-[#3D434E]">Booking Mode</div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setBookingMode('Home Visit')}
                  className={`py-2.5 px-3 rounded border text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${
                    bookingMode === 'Home Visit'
                      ? 'bg-[#0F1F38] border-[#0F1F38] text-white'
                      : 'bg-[#FAF9F6] border-[#D4CFC2] text-[#3D434E]'
                  }`}
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>Home Visit (₹450)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setBookingMode('Repair at Shop')}
                  className={`py-2.5 px-3 rounded border text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${
                    bookingMode === 'Repair at Shop'
                      ? 'bg-[#B85028] border-[#B85028] text-white'
                      : 'bg-[#FAF9F6] border-[#D4CFC2] text-[#3D434E]'
                  }`}
                >
                  <Store className="w-3.5 h-3.5" />
                  <span>Repair at Shop</span>
                </button>
              </div>
            </div>

            <div className="bg-white border border-[#DFDBD0] rounded p-4 space-y-3.5">
              {/* Service Area Selector */}
              <div>
                <label className="block text-xs font-semibold text-[#3D434E] mb-1.5">
                  Service Area *
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {SERVICE_AREAS.map((area) => (
                    <button
                      type="button"
                      key={area}
                      onClick={() => setSelectedArea(area)}
                      className={`py-2 rounded border text-xs font-semibold cursor-pointer ${
                        selectedArea === area
                          ? 'bg-[#0F1F38] border-[#0F1F38] text-white'
                          : 'bg-[#FAF9F6] border-[#D4CFC2] text-[#3D434E]'
                      }`}
                    >
                      {area}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3D434E] mb-1">
                  Customer Name *
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter full name"
                  className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#D4CFC2] rounded focus:outline-none focus:border-[#0F1F38]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3D434E] mb-1">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="10-digit mobile"
                  className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#D4CFC2] rounded focus:outline-none focus:border-[#0F1F38]"
                />
              </div>

              {bookingMode === 'Home Visit' && (
                <div>
                  <label className="block text-xs font-semibold text-[#3D434E] mb-1">
                    Complete Address in {selectedArea} *
                  </label>
                  <textarea
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House No, Colony / Street, Landmark"
                    className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#D4CFC2] rounded focus:outline-none focus:border-[#0F1F38]"
                  />
                </div>
              )}

              {/* Date Picker with Fridays Disabled */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-[#3D434E]">
                    Preferred Date (8 AM – 6 PM) *
                  </label>
                  <span className="font-mono-tech text-[10px] text-[#B85028] font-semibold">
                    Friday Off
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
                            ? 'bg-[#0F1F38] border-[#0F1F38] text-white cursor-pointer'
                            : 'bg-[#FAF9F6] border-[#D4CFC2] text-[#14181F] hover:border-[#0F1F38] cursor-pointer'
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
                  Issue / Service Notes
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the issue or service needed..."
                  className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#D4CFC2] rounded focus:outline-none focus:border-[#0F1F38]"
                />
              </div>
            </div>

            {bookingMode === 'Home Visit' && (
              <div className="bg-[#FFF7ED] border border-[#FDBA74] rounded p-3.5 text-xs text-[#7C2D12] space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#B85028]" />
                  Visiting Charge: ₹450 / visit (Non-Refundable)
                </div>
                <p className="leading-relaxed">
                  Adjusted against your total service bill if you proceed with repair.
                </p>
              </div>
            )}

            {formError && (
              <div className="bg-[#FEF2F2] border border-[#FCA5A5] text-[#991B1B] rounded px-3 py-2.5 text-xs">
                {formError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 bg-[#B85028] hover:bg-[#9E421F] text-white text-sm font-bold rounded transition-colors cursor-pointer"
            >
              {bookingMode === 'Home Visit'
                ? 'Confirm Home Visit (₹450)'
                : 'Confirm Shop Repair Booking'}
            </button>
          </form>
        ) : (
          /* 4. MAIN 4-TAB SCREENS */
          <>
            {activeTab === 'home' && (
              <div className="p-4 space-y-4">
                {/* Area Pill Strip */}
                <div className="flex items-center justify-between bg-white border border-[#DFDBD0] rounded px-3 py-2 text-xs">
                  <div className="flex items-center gap-1.5 text-[#0F1F38] font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-[#B85028]" />
                    <span>{selectedArea}</span>
                  </div>
                  <div className="flex gap-1">
                    {SERVICE_AREAS.map((area) => (
                      <button
                        key={area}
                        onClick={() => setSelectedArea(area)}
                        className={`px-2 py-0.5 rounded text-[10px] font-semibold cursor-pointer ${
                          selectedArea === area
                            ? 'bg-[#0F1F38] text-white'
                            : 'text-[#555D6B] hover:bg-[#F7F5F0]'
                        }`}
                      >
                        {area}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Search Bar */}
                <div className="relative">
                  <Search className="w-4 h-4 text-[#555D6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search AC, Cooler, Fridge, RO, Speaker..."
                    aria-label="Search appliances or issues"
                    className="w-full pl-9 pr-9 py-2.5 bg-white border border-[#D4CFC2] rounded text-xs text-[#14181F] placeholder-[#6B7280] focus:outline-none focus:border-[#0F1F38]"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#555D6B] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {searchQuery.trim() ? (
                  <div className="space-y-2.5">
                    <div className="text-xs font-semibold text-[#555D6B]">
                      Matching Appliances ({filteredServices.length})
                    </div>
                    {filteredServices.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() =>
                          openBookingForm({
                            applianceId: cat.id,
                            applianceName: cat.name,
                            serviceType: 'Service',
                          })
                        }
                        className="w-full bg-white border border-[#DFDBD0] hover:border-[#0F1F38] rounded p-3 flex items-center justify-between gap-3 text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 bg-[#FAF9F6] border border-[#E6E2D8] rounded flex items-center justify-center shrink-0">
                            <ApplianceLogo id={cat.id} className="w-8 h-8" />
                          </div>
                          <div className="min-w-0">
                            <div className="font-bold text-xs text-[#0F1F38] truncate">
                              {cat.name}
                            </div>
                            <div className="text-[11px] text-[#B85028] truncate">
                              {cat.baseEstimate}
                            </div>
                          </div>
                        </div>
                        <span className="px-2.5 py-1.5 bg-[#0F1F38] text-white text-[11px] font-semibold rounded shrink-0">
                          Book
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <>
                    {/* Motion Video Reel */}
                    <MotionShowcase />

                    {/* Dual Booking CTA Strip */}
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => openBookingForm({ mode: 'Home Visit' })}
                        className="py-3 bg-[#B85028] hover:bg-[#9E421F] text-white text-xs font-bold rounded transition-colors cursor-pointer"
                      >
                        Home Visit (₹450)
                      </button>
                      <button
                        onClick={() => openBookingForm({ mode: 'Repair at Shop' })}
                        className="py-3 bg-[#0F1F38] hover:bg-[#193258] text-white text-xs font-semibold rounded transition-colors cursor-pointer"
                      >
                        Repair at Shop
                      </button>
                    </div>

                    {/* Fixed Rate Highlight */}
                    <div className="bg-white border border-[#DFDBD0] rounded p-3.5 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#B85028] font-semibold">
                          Standard Rates
                        </span>
                        <button
                          onClick={() => setActiveTab('services')}
                          className="text-[11px] font-semibold text-[#0F1F38] cursor-pointer"
                        >
                          See all →
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="bg-[#FAF9F6] border border-[#E6E2D8] rounded p-2">
                          <div className="text-[#555D6B] text-[10px]">AC Wash / Dry</div>
                          <div className="font-mono-tech font-bold text-[#0F1F38]">
                            ₹800 / ₹550
                          </div>
                        </div>
                        <div className="bg-[#FAF9F6] border border-[#E6E2D8] rounded p-2">
                          <div className="text-[#555D6B] text-[10px]">Washer Auto / Semi</div>
                          <div className="font-mono-tech font-bold text-[#0F1F38]">
                            ₹650 / ₹500
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* All 8 Appliances Grid */}
                    <div>
                      <div className="flex items-center justify-between mb-2.5">
                        <h2 className="font-bold text-sm text-[#0F1F38]">
                          Service &amp; Repairing
                        </h2>
                        <button
                          onClick={() => setActiveTab('services')}
                          className="text-xs font-semibold text-[#0F1F38] flex items-center gap-0.5 cursor-pointer py-1"
                        >
                          Details <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5">
                        {APPLIANCE_CATEGORIES.map((cat) => (
                          <button
                            key={cat.id}
                            onClick={() =>
                              openBookingForm({
                                applianceId: cat.id,
                                applianceName: cat.name,
                                serviceType: 'Service',
                              })
                            }
                            className="bg-white border border-[#DFDBD0] hover:border-[#0F1F38] rounded p-2.5 flex items-center gap-2.5 text-left transition-colors cursor-pointer min-h-[68px]"
                          >
                            <div className="w-12 h-12 bg-[#FAF9F6] border border-[#E6E2D8] rounded overflow-hidden shrink-0">
                              <ApplianceLogo id={cat.id} alt={cat.name} className="w-full h-full" />
                            </div>
                            <div className="min-w-0">
                              <div className="font-bold text-[11px] text-[#0F1F38] leading-snug">
                                {cat.name}
                              </div>
                              <div className="font-mono-tech text-[10px] text-[#B85028] mt-0.5 leading-tight">
                                {cat.baseEstimate}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Support Footer Card */}
                    <div className="bg-white border border-[#DFDBD0] rounded p-4 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#0F1F38]">
                          {COMPANY_INFO.brandName} · {COMPANY_INFO.name}
                        </span>
                        <a
                          href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                          className="px-2.5 py-1 bg-[#0F1F38] text-white rounded text-[11px] font-semibold inline-flex items-center gap-1"
                        >
                          <PhoneCall className="w-3 h-3" />
                          Call
                        </a>
                      </div>
                      <div className="space-y-1 text-[11px] text-[#3D434E]">
                        <div className="flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 text-[#0F1F38]" />
                          <span>
                            {COMPANY_INFO.workingDays} · {COMPANY_INFO.hours}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[#B85028] font-medium">
                          <CalendarX className="w-3.5 h-3.5" />
                          <span>{COMPANY_INFO.holiday}</span>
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
                  <h2 className="font-display text-xl text-[#0F1F38]">
                    Service &amp; Repairing
                  </h2>
                  <p className="text-xs text-[#555D6B]">
                    Choose servicing or report an issue in {selectedArea}.
                  </p>
                </div>

                {/* Service vs Repairing Sub-Toggle */}
                <div className="grid grid-cols-2 border border-[#D4CFC2] rounded bg-white p-1">
                  <button
                    onClick={() => setServiceSubTab('service')}
                    className={`py-2 text-xs font-semibold rounded-xs cursor-pointer ${
                      serviceSubTab === 'service'
                        ? 'bg-[#0F1F38] text-white'
                        : 'text-[#555D6B]'
                    }`}
                  >
                    Servicing &amp; Rates
                  </button>
                  <button
                    onClick={() => setServiceSubTab('repair')}
                    className={`py-2 text-xs font-semibold rounded-xs cursor-pointer ${
                      serviceSubTab === 'repair'
                        ? 'bg-[#B85028] text-white'
                        : 'text-[#555D6B]'
                    }`}
                  >
                    Common Faults
                  </button>
                </div>

                {serviceSubTab === 'service' ? (
                  APPLIANCE_CATEGORIES.map((cat) => (
                    <div
                      key={cat.id}
                      className="bg-white border border-[#DFDBD0] rounded p-4 space-y-3"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 bg-[#FAF9F6] border border-[#DFDBD0] rounded flex items-center justify-center shrink-0">
                          <ApplianceLogo id={cat.id} className="w-10 h-10" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="font-bold text-sm text-[#0F1F38] truncate">
                              {cat.name}
                            </h3>
                            <span className="font-mono-tech text-[10px] text-[#B85028] font-semibold bg-[#FAF9F6] border border-[#DFDBD0] px-2 py-0.5 rounded shrink-0">
                              {cat.baseEstimate}
                            </span>
                          </div>
                          <p className="text-xs text-[#555D6B] mt-1 leading-relaxed">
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
                        className="w-full py-2.5 bg-[#0F1F38] hover:bg-[#193258] text-white text-xs font-semibold rounded transition-colors cursor-pointer"
                      >
                        Book Service
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="space-y-2.5">
                    {REPAIR_ISSUES.map((issue) => {
                      const cat = APPLIANCE_CATEGORIES.find(
                        (c) => c.id === issue.applianceId,
                      );
                      return (
                        <div
                          key={issue.id}
                          className="bg-white border border-[#DFDBD0] rounded p-3.5 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-11 h-11 bg-[#FAF9F6] border border-[#DFDBD0] rounded flex items-center justify-center shrink-0">
                              <ApplianceLogo id={issue.applianceId} className="w-9 h-9" />
                            </div>
                            <div className="min-w-0">
                              <div className="font-semibold text-xs text-[#0F1F38] leading-snug">
                                {issue.label}
                              </div>
                              <div className="text-[11px] text-[#555D6B] mt-0.5">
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
                            className="shrink-0 px-3.5 py-2 bg-[#B85028] hover:bg-[#9E421F] text-white text-xs font-semibold rounded cursor-pointer"
                          >
                            Book
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'products' && (
              <div className="p-4 space-y-3">
                <div>
                  <h2 className="font-display text-xl text-[#0F1F38]">
                    Shaan Care Products
                  </h2>
                  <p className="text-xs text-[#555D6B]">
                    Genuine spares, stabilizers &amp; accessories delivered or fitted at
                    your doorstep.
                  </p>
                </div>

                {PRODUCTS_CATALOG.map((prod) => (
                  <div
                    key={prod.id}
                    className="bg-white border border-[#DFDBD0] rounded p-4 space-y-2.5"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-16 h-16 bg-[#FAF9F6] border border-[#DFDBD0] rounded overflow-hidden shrink-0">
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-mono-tech text-[10px] uppercase text-[#B85028] font-semibold">
                          {prod.category}
                        </div>
                        <h3 className="font-bold text-sm text-[#0F1F38]">{prod.name}</h3>
                        <p className="text-xs text-[#555D6B] mt-0.5">{prod.desc}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-[#EAE7DF]">
                      <span className="font-mono-tech font-bold text-sm text-[#0F1F38]">
                        {prod.price}
                      </span>
                      <button
                        onClick={() =>
                          openBookingForm({
                            applianceId: prod.applianceId,
                            applianceName: prod.name,
                            serviceType: 'Product Order',
                          })
                        }
                        className="px-4 py-2 bg-[#0F1F38] hover:bg-[#193258] text-white text-xs font-semibold rounded cursor-pointer"
                      >
                        Request Product
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'enquiry' && (
              <div className="p-4 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-xl text-[#0F1F38]">
                      Enquiry &amp; Feedback
                    </h2>
                    <p className="text-xs text-[#555D6B]">
                      {COMPANY_INFO.areas} · {COMPANY_INFO.hours}
                    </p>
                  </div>
                  <a
                    href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                    className="px-3 py-2 bg-[#0F1F38] text-white text-xs font-semibold rounded inline-flex items-center gap-1.5 shrink-0"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call
                  </a>
                </div>

                <div className="grid grid-cols-2 border border-[#D4CFC2] rounded bg-white p-1">
                  <button
                    onClick={() => {
                      setEnquiryMode('enquiry');
                      setEnqSubmitted(false);
                    }}
                    className={`py-2 text-xs font-semibold rounded-xs cursor-pointer ${
                      enquiryMode === 'enquiry'
                        ? 'bg-[#0F1F38] text-white'
                        : 'text-[#555D6B]'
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
                        ? 'bg-[#0F1F38] text-white'
                        : 'text-[#555D6B]'
                    }`}
                  >
                    Rate &amp; Feedback
                  </button>
                </div>

                {enqSubmitted ? (
                  <div className="bg-white border border-[#DFDBD0] rounded p-5 text-center space-y-2">
                    <CheckCircle2 className="w-8 h-8 text-[#065F46] mx-auto" />
                    <div className="font-bold text-sm text-[#0F1F38]">Thank You!</div>
                    <p className="text-xs text-[#555D6B]">
                      Your {enquiryMode} has been recorded for Shaan Care (demo).
                    </p>
                    <button
                      onClick={() => setEnqSubmitted(false)}
                      className="mt-2 px-4 py-2 bg-[#0F1F38] text-white text-xs font-semibold rounded cursor-pointer"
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
                    className="bg-white border border-[#DFDBD0] rounded p-4 space-y-3"
                  >
                    <div>
                      <label className="block text-xs font-semibold text-[#3D434E] mb-1">
                        Your Name *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="Enter name"
                        className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#D4CFC2] rounded"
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
                        className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#D4CFC2] rounded"
                      />
                    </div>

                    {enquiryMode === 'feedback' && (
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
                              className="p-2 border border-[#DFDBD0] rounded bg-[#FAF9F6] cursor-pointer"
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
                        placeholder="Write your question or feedback..."
                        className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#D4CFC2] rounded"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-[#0F1F38] hover:bg-[#193258] text-white text-xs font-bold rounded cursor-pointer"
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
        className="bg-white border-t border-[#DFDBD0] grid grid-cols-4 shrink-0"
      >
        {[
          { id: 'home', label: 'Home', icon: Home },
          { id: 'services', label: 'Services', icon: Wrench },
          { id: 'products', label: 'Products', icon: ShoppingBag },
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
                  ? 'text-[#B85028] border-t-2 border-[#B85028]'
                  : 'text-[#555D6B] hover:text-[#0F1F38] border-t-2 border-transparent'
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
    <div className="min-h-screen bg-[#EAE7DF] flex flex-col">
      <div className="hidden md:flex items-center justify-between px-6 py-2.5 bg-[#0F1F38] text-[#D1D5DB] text-xs border-b border-[#1D3254]">
        <div className="flex items-center gap-2 font-mono-tech">
          <Smartphone className="w-4 h-4 text-[#E3A857]" />
          <span>Shaan Care (by Shaan Enterprises) — Mobile App Demo</span>
        </div>
        <button
          onClick={() => setFrameMode(frameMode === 'phone' ? 'full' : 'phone')}
          className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded text-white font-medium flex items-center gap-1.5 cursor-pointer"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span>{frameMode === 'phone' ? 'Full Width View' : 'Phone Frame View'}</span>
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center md:p-6">
        {frameMode === 'phone' ? (
          <div className="w-full h-screen md:w-[390px] md:h-[780px] md:rounded-[28px] md:border-[8px] md:border-[#1E2229] md:shadow-2xl overflow-hidden bg-[#F7F5F0]">
            {appShell}
          </div>
        ) : (
          <div className="w-full max-w-md h-screen md:h-[820px] border border-[#D4CFC2] rounded-md overflow-hidden bg-[#F7F5F0]">
            {appShell}
          </div>
        )}
      </div>
    </div>
  );
}
