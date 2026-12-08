import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import MotionShowcase from '../components/MotionShowcase';
import ApplianceLogo from '../components/ApplianceLogo';
import {
  Download,
  ArrowRight,
  ExternalLink,
  Wrench,
  ShieldCheck,
  MapPin,
  Store,
  Home,
  ShoppingBag,
} from 'lucide-react';
import {
  APPLIANCE_CATEGORIES,
  RATE_CARD,
  PRODUCTS_CATALOG,
  SERVICE_AREAS,
  COMPANY_INFO,
} from '../data/services';
import { ICON_MAP } from '../components/IconMap';

export default function HomePage() {
  return (
    <>
      {/* Editorial Hero Section */}
      <section className="border-b border-[#DFDBD0] bg-[#F7F5F0] relative overflow-hidden">
        {/* Subtle architectural grid accent */}
        <div
          className="absolute inset-0 opacity-[0.35] pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(#C8C2B4 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-14 lg:py-20 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 border border-[#D4CFC2] bg-white px-3.5 py-1.5 rounded text-xs font-mono-tech uppercase tracking-wider text-[#0F1F38] shadow-2xs">
              <MapPin className="w-3.5 h-3.5 text-[#B85028]" />
              <span>Serving {SERVICE_AREAS.join(' · ')}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] text-[#0F1F38] leading-[1.08] tracking-tight">
              Precision care for every home appliance.
            </h1>

            <p className="text-base sm:text-lg text-[#4B5260] max-w-xl leading-relaxed">
              <strong className="text-[#0F1F38]">Shaan Care</strong> by Shaan Enterprises
              brings certified technicians to your doorstep—or lets you book a workshop
              repair at our shop. Flat{' '}
              <strong className="text-[#B85028]">₹450 home visit charge</strong>{' '}
              (non-refundable, adjusted when you proceed).
            </p>

            {/* Dual Booking Mode Highlights */}
            <div className="grid sm:grid-cols-2 gap-3 max-w-xl pt-1">
              <Link
                to="/download-app"
                className="p-3.5 bg-white border border-[#D4CFC2] hover:border-[#0F1F38] rounded flex items-center gap-3 transition-all hover:-translate-y-0.5 hover:shadow-sm"
              >
                <div className="w-9 h-9 bg-[#0F1F38] text-[#E3A857] rounded flex items-center justify-center shrink-0">
                  <Home className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-xs text-[#0F1F38]">
                    Online Home Visit
                  </div>
                  <div className="text-[11px] text-[#555D6B]">
                    ₹450 visit · Technician at doorstep
                  </div>
                </div>
              </Link>

              <Link
                to="/download-app"
                className="p-3.5 bg-white border border-[#D4CFC2] hover:border-[#B85028] rounded flex items-center gap-3 transition-all hover:-translate-y-0.5 hover:shadow-sm"
              >
                <div className="w-9 h-9 bg-[#B85028] text-white rounded flex items-center justify-center shrink-0">
                  <Store className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-xs text-[#0F1F38]">
                    Book Repair at Shop
                  </div>
                  <div className="text-[11px] text-[#555D6B]">
                    Drop-off at Shaan Enterprises
                  </div>
                </div>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/download-app"
                className="px-6 py-3 bg-[#0F1F38] hover:bg-[#193258] text-white text-sm font-semibold rounded transition-colors inline-flex items-center gap-2 shadow-xs"
              >
                <Download className="w-4 h-4 text-[#E3A857]" />
                Get Shaan Care App
              </Link>
              <Link
                to="/services"
                className="px-6 py-3 bg-white hover:bg-[#EDEAE2] text-[#0F1F38] border border-[#C9C3B8] text-sm font-semibold rounded transition-colors inline-flex items-center gap-2"
              >
                View Rate Card &amp; Services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right: High-Class QR & App Card */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-[#D4CFC2] rounded-md overflow-hidden shadow-sm">
              <div className="bg-[#0F1F38] text-white px-5 py-3.5 flex items-center justify-between border-b border-[#1D3254]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#E3A857] rounded-xs" />
                  <span className="font-mono-tech text-xs uppercase tracking-wider">
                    Shaan Care App
                  </span>
                </div>
                <span className="font-mono-tech text-[11px] text-[#B8C7DC]">
                  {COMPANY_INFO.hours}
                </span>
              </div>

              <div className="p-6 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-6">
                <div className="p-3 bg-[#F7F5F0] border border-[#DFDBD0] rounded shrink-0">
                  <QRCodeSVG
                    value={COMPANY_INFO.appUrl}
                    size={138}
                    level="M"
                    bgColor="#F7F5F0"
                    fgColor="#0F1F38"
                  />
                </div>

                <div className="space-y-3 text-center sm:text-left lg:text-center xl:text-left">
                  <h2 className="font-bold text-base text-[#0F1F38]">
                    Scan QR to Book Service
                  </h2>
                  <p className="text-xs text-[#555D6B] leading-relaxed">
                    Open the Shaan Care mobile app to book a Home Visit or Shop Repair in
                    Dehradun, Doiwala &amp; Vikasnagar.
                  </p>
                  <div className="flex flex-col gap-2 pt-1">
                    <a
                      href={COMPANY_INFO.appUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2.5 bg-[#B85028] hover:bg-[#9E421F] text-white text-xs font-semibold rounded transition-colors inline-flex items-center justify-center gap-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Launch Shaan Care App
                    </a>
                    <Link
                      to="/download-app"
                      className="px-4 py-2.5 bg-[#F7F5F0] hover:bg-[#EAE7DF] text-[#0F1F38] border border-[#D4CFC2] text-xs font-semibold rounded transition-colors inline-flex items-center justify-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download Android APK
                    </Link>
                  </div>
                </div>
              </div>

              <div className="bg-[#FAF9F6] border-t border-[#E6E2D8] px-5 py-2.5 flex items-center justify-between text-[11px] font-mono-tech text-[#555D6B]">
                <span>Open: {COMPANY_INFO.workingDays}</span>
                <span className="text-[#B85028] font-semibold">Friday Off</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Cell Spec Strip */}
        <div className="relative border-t border-[#DFDBD0] bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#DFDBD0]">
            <div className="py-5 pr-4">
              <div className="font-mono-tech text-xl font-semibold text-[#0F1F38]">
                ₹450 / visit
              </div>
              <div className="text-xs font-medium text-[#555D6B] mt-1">
                Non-refundable inspection · Adjusted on repair
              </div>
            </div>
            <div className="py-5 px-0 lg:px-6">
              <div className="font-mono-tech text-xl font-semibold text-[#0F1F38]">
                8 AM – 6 PM
              </div>
              <div className="text-xs font-medium text-[#555D6B] mt-1">
                Sat–Thu working hours · Friday Weekly Off
              </div>
            </div>
            <div className="py-5 pr-4 lg:px-6">
              <div className="font-mono-tech text-xl font-semibold text-[#0F1F38]">
                3 Service Zones
              </div>
              <div className="text-xs font-medium text-[#555D6B] mt-1">
                Dehradun · Doiwala · Vikasnagar
              </div>
            </div>
            <div className="py-5 pl-0 lg:pl-6">
              <div className="font-mono-tech text-xl font-semibold text-[#0F1F38]">
                Home &amp; Shop
              </div>
              <div className="text-xs font-medium text-[#555D6B] mt-1">
                Book online home visit or repair at shop
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Motion Video Showcase & Craftsmanship Gallery */}
      <section className="py-14 border-b border-[#DFDBD0] bg-[#F7F5F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <MotionShowcase />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="font-mono-tech text-xs uppercase tracking-wider text-[#B85028] font-semibold">
              In-Home &amp; Workshop Standards
            </div>
            <h2 className="font-display text-3xl text-[#0F1F38] leading-tight">
              Built for reliability across Dehradun, Doiwala &amp; Vikasnagar.
            </h2>
            <p className="text-sm text-[#4B5260] leading-relaxed">
              Whether our technician visits your home for a ₹450 inspection or you drop
              your appliance at our workshop, every repair uses tested components and
              upfront rate cards.
            </p>
            <div className="grid grid-cols-3 gap-2.5 pt-1">
              {[
                { src: '/images/hero-care.jpg', label: 'Home Cooling' },
                { src: '/images/technician-craft.jpg', label: 'On-Site Check' },
                { src: '/images/workshop-repair.jpg', label: 'Shop Bench' },
              ].map((img) => (
                <div
                  key={img.label}
                  className="bg-white border border-[#DFDBD0] rounded overflow-hidden"
                >
                  <img
                    src={img.src}
                    alt={img.label}
                    className="w-full h-16 object-cover"
                  />
                  <div className="px-2 py-1 text-[10px] font-mono-tech text-[#0F1F38] truncate">
                    {img.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Transparent Rate Card & Featured Services */}
      <section className="py-16 border-b border-[#DFDBD0] bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
          {/* Rate Card Banner */}
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              <div className="font-mono-tech text-xs uppercase tracking-wider text-[#B85028] font-semibold">
                Standard Service Tariff
              </div>
              <h2 className="font-display text-3xl text-[#0F1F38]">
                Upfront rates, zero guesswork.
              </h2>
              <p className="text-sm text-[#4B5260] leading-relaxed">
                Standard servicing rates for AC and Washing Machines are fixed upfront.
                For fault diagnostics, our ₹450 home visit charge is adjusted when you
                proceed with the repair.
              </p>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F1F38] hover:text-[#B85028] pt-1"
              >
                Explore all 8 service categories
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="lg:col-span-7 bg-[#FAF9F6] border border-[#DFDBD0] rounded-md overflow-hidden">
              <div className="bg-[#0F1F38] text-white px-5 py-3 flex items-center justify-between text-xs font-mono-tech uppercase tracking-wider">
                <span>Service</span>
                <span>Standard Rate</span>
              </div>
              <div className="divide-y divide-[#E6E2D8]">
                {RATE_CARD.map((row) => (
                  <div
                    key={row.item}
                    className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-white transition-colors"
                  >
                    <div>
                      <div className="font-semibold text-sm text-[#0F1F38]">{row.item}</div>
                      <div className="text-xs text-[#555D6B]">{row.note}</div>
                    </div>
                    <span className="font-mono-tech text-sm font-bold text-[#B85028] shrink-0">
                      {row.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Service Categories Grid */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
              <div>
                <div className="font-mono-tech text-xs uppercase tracking-wider text-[#B85028] font-semibold">
                  Service &amp; Repairing
                </div>
                <h2 className="font-display text-3xl text-[#0F1F38] mt-1">
                  Appliances We Care For
                </h2>
              </div>
              <Link
                to="/services"
                className="px-4 py-2 bg-[#F7F5F0] hover:bg-[#EAE7DF] border border-[#D4CFC2] text-xs font-semibold text-[#0F1F38] rounded inline-flex items-center gap-1.5 self-start"
              >
                Full Catalogue &amp; Rates
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {APPLIANCE_CATEGORIES.map((item) => (
                  <div
                    key={item.id}
                    className="border border-[#DFDBD0] bg-[#FAF9F6] hover:bg-white hover:border-[#0F1F38] rounded-md p-5 flex flex-col justify-between transition-all hover:-translate-y-0.5 hover:shadow-sm"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div className="w-12 h-12 bg-white border border-[#DFDBD0] rounded overflow-hidden shrink-0">
                          <ApplianceLogo id={item.id} alt={item.name} className="w-full h-full" />
                        </div>
                        <span className="font-mono-tech text-[10px] px-2 py-0.5 bg-white border border-[#DFDBD0] text-[#555D6B] rounded-xs">
                          {item.baseEstimate}
                        </span>
                      </div>
                      <h3 className="font-bold text-sm text-[#0F1F38]">{item.name}</h3>
                      <p className="text-xs text-[#555D6B] mt-1.5 leading-relaxed">
                        {item.shortDesc}
                      </p>
                    </div>
                    <Link
                      to={`/download-app?service=${encodeURIComponent(item.name)}`}
                      className="mt-4 w-full py-2 px-3 bg-white hover:bg-[#0F1F38] text-[#0F1F38] hover:text-white border border-[#C9C3B8] hover:border-[#0F1F38] text-xs font-semibold rounded transition-colors flex items-center justify-between"
                    >
                      <span>Book Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Genuine Products & Accessories Preview */}
      <section className="py-14 border-b border-[#DFDBD0] bg-[#F7F5F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <div className="font-mono-tech text-xs uppercase tracking-wider text-[#B85028] font-semibold">
                Shaan Care Products
              </div>
              <h2 className="font-display text-3xl text-[#0F1F38] mt-1">
                Genuine Spares &amp; Accessories
              </h2>
            </div>
            <Link
              to="/services#products"
              className="px-4 py-2 bg-white hover:bg-[#EAE7DF] border border-[#D4CFC2] text-xs font-semibold text-[#0F1F38] rounded inline-flex items-center gap-1.5 self-start"
            >
              View Products
              <ShoppingBag className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRODUCTS_CATALOG.map((prod) => (
              <div
                key={prod.id}
                className="bg-white border border-[#DFDBD0] rounded-md overflow-hidden flex flex-col justify-between hover:border-[#0F1F38] transition-all hover:-translate-y-0.5 hover:shadow-sm"
              >
                <div>
                  <div className="h-40 bg-[#FAF9F6] border-b border-[#E6E2D8] overflow-hidden">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#B85028] font-semibold">
                      {prod.category}
                    </div>
                    <h3 className="font-bold text-sm text-[#0F1F38] mt-1">{prod.name}</h3>
                    <p className="text-xs text-[#555D6B] mt-1.5 leading-relaxed">
                      {prod.desc}
                    </p>
                  </div>
                </div>
                <div className="mx-4 mb-4 pt-3 border-t border-[#EAE7DF] flex items-center justify-between">
                  <span className="font-mono-tech font-bold text-sm text-[#0F1F38]">
                    {prod.price}
                  </span>
                  <Link
                    to={`/download-app?service=${encodeURIComponent(prod.name)}`}
                    className="text-xs font-semibold text-[#B85028] hover:underline"
                  >
                    Order in App →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Policy & About Split */}
      <section className="py-14 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-6">
          <div className="bg-[#FAF9F6] border border-[#DFDBD0] rounded-md p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-2.5">
              <div className="font-mono-tech text-xs uppercase tracking-wider text-[#B85028] font-semibold">
                Coverage &amp; Timings
              </div>
              <h3 className="font-display text-2xl text-[#0F1F38]">
                Dehradun, Doiwala &amp; Vikasnagar
              </h3>
              <p className="text-sm text-[#4B5260] leading-relaxed">
                Our workshop operates {COMPANY_INFO.workingDays} from {COMPANY_INFO.hours}.
                Friday is our weekly holiday. Book a technician home visit or drop your
                appliance directly at our shop.
              </p>
            </div>
            <Link
              to="/about"
              className="self-start px-4 py-2.5 bg-[#0F1F38] hover:bg-[#193258] text-white text-xs font-semibold rounded inline-flex items-center gap-2"
            >
              About Shaan Care
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="bg-[#FAF9F6] border border-[#DFDBD0] rounded-md p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-2.5">
              <div className="font-mono-tech text-xs uppercase tracking-wider text-[#B85028] font-semibold">
                Visiting Charge Policy
              </div>
              <h3 className="font-display text-2xl text-[#0F1F38]">
                ₹450 Visit Charge (Adjusted on Repair)
              </h3>
              <p className="text-sm text-[#4B5260] leading-relaxed">
                The ₹450 home visit &amp; inspection charge is non-refundable if you
                decline service after inspection, and 100% adjusted against your total
                service bill when you proceed.
              </p>
              <div className="flex items-center gap-2 text-xs font-medium text-[#0F1F38] bg-white border border-[#E6E2D8] px-3 py-2 rounded">
                <ShieldCheck className="w-4 h-4 shrink-0 text-[#B85028]" />
                <span>Spare parts &amp; additional repairs require your approval first.</span>
              </div>
            </div>
            <Link
              to="/visit-policy"
              className="self-start px-4 py-2.5 bg-[#B85028] hover:bg-[#9E421F] text-white text-xs font-semibold rounded inline-flex items-center gap-2"
            >
              View Full Policy &amp; Example
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
