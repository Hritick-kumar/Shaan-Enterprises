import { useState, useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Smartphone, Phone, Mail, MapPin, Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { COMPANY_INFO } from '../data/services';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services & Rates' },
  { to: '/visit-policy', label: '₹450 Visit Policy' },
  { to: '/download-app', label: 'Get Shaan Care' },
  { to: '/contact', label: 'Contact' },
];

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#14181F]">
      {/* Main Navigation */}
      <header className="sticky top-0 z-30 bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#DFDBD0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3.5 group">
            <BrandLogo className="w-10 h-10 shrink-0 transition-transform group-hover:scale-105" variant="navy" />
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-bold text-base tracking-tight text-[#0F1F38] leading-none">
                  {COMPANY_INFO.brandName}
                </span>
                <span className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-widest text-[#B85028] font-semibold">
                  by {COMPANY_INFO.name}
                </span>
              </div>
              <div className="text-[11px] font-mono-tech uppercase tracking-wider text-[#555D6B] mt-1">
                {COMPANY_INFO.areas}
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `py-1.5 transition-colors border-b-2 ${
                    isActive
                      ? 'text-[#0F1F38] font-semibold border-[#B85028]'
                      : 'text-[#4B5260] border-transparent hover:text-[#0F1F38]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              to="/download-app"
              className="px-4 py-2.5 bg-[#0F1F38] hover:bg-[#193258] text-white text-xs sm:text-sm font-semibold rounded transition-colors flex items-center gap-2 shadow-xs"
            >
              <Smartphone className="w-4 h-4 text-[#E3A857]" />
              <span>Book via App</span>
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 border border-[#D5D0C5] bg-white rounded text-[#14181F] cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#DFDBD0] bg-white px-4 py-3 space-y-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `block px-3 py-2.5 rounded text-sm font-medium ${
                    isActive
                      ? 'bg-[#0F1F38] text-white'
                      : 'text-[#3D434E] hover:bg-[#F7F5F0]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        )}
      </header>

      {/* Page Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#0B1526] text-[#C8CED8] py-14 border-t border-[#1D2B42]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <BrandLogo className="w-9 h-9 shrink-0" variant="copper" />
              <div>
                <div className="font-bold text-white text-base leading-none">
                  {COMPANY_INFO.brandName}
                </div>
                <div className="text-[10px] font-mono-tech uppercase tracking-wider text-[#E3A857] mt-1">
                  {COMPANY_INFO.name}
                </div>
              </div>
            </div>
            <p className="text-xs text-[#9AA3B2] leading-relaxed">
              Trusted appliance servicing, doorstep diagnostics, workshop repairs, and
              genuine products across {COMPANY_INFO.areas}.
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <div className="font-mono-tech uppercase tracking-wider text-white font-semibold mb-2">
              Navigation
            </div>
            <ul className="space-y-1.5">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="font-mono-tech uppercase tracking-wider text-white font-semibold mb-2">
              Workshop &amp; Areas
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#E3A857] shrink-0 mt-0.5" />
              <span>{COMPANY_INFO.areas}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#E3A857] shrink-0" />
              <span>{COMPANY_INFO.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#E3A857] shrink-0" />
              <span>{COMPANY_INFO.supportEmail}</span>
            </div>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="font-mono-tech uppercase tracking-wider text-white font-semibold mb-2">
              Timings &amp; Booking
            </div>
            <div>Open: {COMPANY_INFO.workingDays}</div>
            <div>Hours: {COMPANY_INFO.hours}</div>
            <div className="text-[#F3C6B6] font-medium">
              Weekly Off: {COMPANY_INFO.holiday}
            </div>
            <div className="text-[#9AA3B2]">
              Home Visit (₹450) · Book Repair at Shop
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-10 pt-6 border-t border-[#1D2B42] text-[11px] text-[#788292] flex flex-wrap justify-between gap-2">
          <span>
            © 2026 {COMPANY_INFO.brandName} · {COMPANY_INFO.name}. All rights reserved.
          </span>
          <span className="font-mono-tech">Dehradun · Doiwala · Vikasnagar</span>
        </div>
      </footer>
    </div>
  );
}
