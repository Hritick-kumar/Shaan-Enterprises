import { useState, useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Smartphone, Phone, Mail, MapPin, Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { COMPANY_INFO } from '../data/services';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/visit-policy', label: '₹450 Visit Policy' },
  { to: '/download-app', label: 'Get App' },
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
    <div className="min-h-screen flex flex-col bg-[#F6F5F1] text-[#16191D]">
      {/* Main Navigation */}
      <header className="sticky top-0 z-30 bg-[#F6F5F1]/95 backdrop-blur-sm border-b border-[#DEDAD0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <BrandLogo className="w-10 h-10 shrink-0" variant="navy" />
            <div>
              <div className="font-bold text-base tracking-tight text-[#16191D] leading-none">
                {COMPANY_INFO.name}
              </div>
              <div className="text-[11px] font-mono-tech uppercase tracking-wider text-[#525866] mt-1">
                {COMPANY_INFO.tagline}
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `py-1 transition-colors border-b-2 ${
                    isActive
                      ? 'text-[#183153] font-semibold border-[#C2512D]'
                      : 'text-[#3D434E] border-transparent hover:text-[#183153]'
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
              className="px-4 py-2 bg-[#C2512D] hover:bg-[#A94322] text-white text-sm font-semibold rounded transition-colors flex items-center gap-2"
            >
              <Smartphone className="w-4 h-4" />
              <span>Book via App</span>
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 border border-[#D5D0C5] bg-white rounded text-[#16191D] cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[#DEDAD0] bg-white px-4 py-3 space-y-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded text-sm font-medium ${
                    isActive
                      ? 'bg-[#183153] text-white'
                      : 'text-[#3D434E] hover:bg-[#F6F5F1]'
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
      <footer className="bg-[#12161C] text-[#C8CED8] py-12 border-t border-[#232A35]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <BrandLogo className="w-8 h-8 shrink-0" variant="copper" />
              <span className="font-bold text-white text-base">{COMPANY_INFO.name}</span>
            </div>
            <p className="text-xs text-[#9AA3B2] leading-relaxed">
              Doorstep home appliance servicing, fault diagnostics, and genuine spare-part
              repairs with transparent ₹450 inspection adjustment.
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <div className="font-mono-tech uppercase tracking-wider text-white font-semibold mb-2">
              Pages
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
              Workshop &amp; Support
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#E58A68] shrink-0 mt-0.5" />
              <span>
                {COMPANY_INFO.address}, {COMPANY_INFO.city}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#E58A68] shrink-0" />
              <span>{COMPANY_INFO.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#E58A68] shrink-0" />
              <span>{COMPANY_INFO.supportEmail}</span>
            </div>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="font-mono-tech uppercase tracking-wider text-white font-semibold mb-2">
              Service Hours
            </div>
            <div>Working Days: {COMPANY_INFO.workingDays}</div>
            <div>Hours: {COMPANY_INFO.hours}</div>
            <div className="text-[#F3C6B6] font-medium">
              Weekly Holiday: {COMPANY_INFO.holiday}
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-10 pt-6 border-t border-[#232A35] text-[11px] text-[#788292] flex flex-wrap justify-between gap-2">
          <span>© 2026 {COMPANY_INFO.name}. All rights reserved.</span>
          <span className="font-mono-tech">Demo Showcase · Website &amp; App</span>
        </div>
      </footer>
    </div>
  );
}
