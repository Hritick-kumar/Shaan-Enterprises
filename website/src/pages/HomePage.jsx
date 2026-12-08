import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import {
  Download,
  ArrowRight,
  ExternalLink,
  Wrench,
  ShieldCheck,
  Check,
} from 'lucide-react';
import { APPLIANCE_CATEGORIES, COMPANY_INFO } from '../data/services';
import { ICON_MAP } from '../components/IconMap';

export default function HomePage() {
  const featuredServices = APPLIANCE_CATEGORIES.slice(0, 6);

  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-[#DEDAD0] bg-[#F6F5F1]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-16 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 border border-[#D5D0C5] bg-white px-3 py-1 rounded text-xs font-mono-tech uppercase tracking-wider text-[#183153]">
              <span className="w-2 h-2 bg-[#C2512D] rounded-xs" />
              Doorstep Appliance Care · Mumbai
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-[#16191D] leading-[1.12]">
              Honest appliance service &amp; repair, right at your doorstep.
            </h1>

            <p className="text-base sm:text-lg text-[#4A505C] max-w-xl leading-relaxed">
              Shaan Enterprises sends trained technicians to inspect and repair Air
              Conditioners, Refrigerators, Washing Machines, Microwaves, LED TVs, and
              more. Pay a flat <strong className="text-[#16191D]">₹450 visit charge</strong>{' '}
              for inspection—fully adjusted in your final bill when you proceed.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/download-app"
                className="px-5 py-3 bg-[#183153] hover:bg-[#11243E] text-white text-sm font-semibold rounded transition-colors inline-flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Mobile App
              </Link>
              <Link
                to="/services"
                className="px-5 py-3 bg-white hover:bg-[#EDEAE2] text-[#16191D] border border-[#C9C3B8] text-sm font-semibold rounded transition-colors inline-flex items-center gap-2"
              >
                Browse 10 Categories
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right: QR & App Download Card */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-[#D5D0C5] rounded-md overflow-hidden">
              <div className="bg-[#183153] text-white px-5 py-3 flex items-center justify-between">
                <span className="font-mono-tech text-xs uppercase tracking-wider">
                  Shaan Enterprises App
                </span>
                <span className="font-mono-tech text-[11px] text-[#B8C7DC]">
                  {COMPANY_INFO.apkVersion}
                </span>
              </div>

              <div className="p-6 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-6">
                <div className="p-3 bg-white border border-[#DEDAD0] rounded shrink-0">
                  <QRCodeSVG
                    value={COMPANY_INFO.appUrl}
                    size={136}
                    level="M"
                    bgColor="#FFFFFF"
                    fgColor="#16191D"
                  />
                </div>

                <div className="space-y-3 text-center sm:text-left lg:text-center xl:text-left">
                  <h2 className="font-bold text-base text-[#16191D]">
                    Scan QR to Book a Home Visit
                  </h2>
                  <p className="text-xs text-[#525866] leading-relaxed">
                    Point your phone camera at the QR code to launch the Shaan
                    Enterprises booking app, pick an appliance, and choose your visit
                    date.
                  </p>
                  <div className="flex flex-col gap-2 pt-1">
                    <a
                      href={COMPANY_INFO.appUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3.5 py-2 bg-[#C2512D] hover:bg-[#A94322] text-white text-xs font-semibold rounded transition-colors inline-flex items-center justify-center gap-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Open Mobile App Demo
                    </a>
                    <Link
                      to="/download-app"
                      className="px-3.5 py-2 bg-[#F6F5F1] hover:bg-[#EAE7DF] text-[#16191D] border border-[#D5D0C5] text-xs font-semibold rounded transition-colors inline-flex items-center justify-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download Android APK
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Cell Spec Strip */}
        <div className="border-t border-[#DEDAD0] bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#DEDAD0]">
            <div className="py-5 pr-4">
              <div className="font-mono-tech text-xl font-semibold text-[#183153]">
                ₹450
              </div>
              <div className="text-xs font-medium text-[#525866] mt-1">
                Visit &amp; inspection charge (adjusted on repair)
              </div>
            </div>
            <div className="py-5 px-0 lg:px-6">
              <div className="font-mono-tech text-xl font-semibold text-[#183153]">
                6 Days / Wk
              </div>
              <div className="text-xs font-medium text-[#525866] mt-1">
                Mon–Thu &amp; Sat–Sun · Closed Fridays
              </div>
            </div>
            <div className="py-5 pr-4 lg:px-6">
              <div className="font-mono-tech text-xl font-semibold text-[#183153]">
                10 Categories
              </div>
              <div className="text-xs font-medium text-[#525866] mt-1">
                AC, Fridge, Washer, TV, RO, Geyser &amp; more
              </div>
            </div>
            <div className="py-5 pl-0 lg:pl-6">
              <div className="font-mono-tech text-xl font-semibold text-[#183153]">
                Date-Based
              </div>
              <div className="text-xs font-medium text-[#525866] mt-1">
                Simple date selection, no rigid hourly slots
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Preview */}
      <section className="py-14 border-b border-[#DEDAD0] bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="font-mono-tech text-xs uppercase tracking-wider text-[#C2512D] font-semibold">
                Popular Categories
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#16191D] mt-1">
                Appliances We Service &amp; Repair
              </h2>
            </div>
            <Link
              to="/services"
              className="px-4 py-2 bg-[#F6F5F1] hover:bg-[#EAE7DF] border border-[#D5D0C5] text-xs font-semibold text-[#183153] rounded inline-flex items-center gap-1.5 self-start"
            >
              View All 10 Categories
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredServices.map((item) => {
              const Icon = ICON_MAP[item.id] || Wrench;
              return (
                <div
                  key={item.id}
                  className="border border-[#DEDAD0] bg-[#FAF9F6] rounded-md p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="w-10 h-10 bg-white border border-[#DEDAD0] rounded flex items-center justify-center text-[#183153]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono-tech text-[11px] px-2 py-0.5 bg-white border border-[#DEDAD0] text-[#525866] rounded-xs">
                        {item.baseEstimate}
                      </span>
                    </div>
                    <h3 className="font-bold text-base text-[#16191D]">{item.name}</h3>
                    <p className="text-xs text-[#525866] mt-1.5 leading-relaxed">
                      {item.shortDesc}
                    </p>
                  </div>
                  <Link
                    to={`/download-app?service=${encodeURIComponent(item.name)}`}
                    className="mt-5 w-full py-2 px-3 bg-white hover:bg-[#183153] text-[#183153] hover:text-white border border-[#C9C3B8] hover:border-[#183153] text-xs font-semibold rounded transition-colors flex items-center justify-between"
                  >
                    <span>Book via Mobile App</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Summary Cards for About & Visit Policy */}
      <section className="py-14 bg-[#F6F5F1]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#DEDAD0] rounded-md p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="font-mono-tech text-xs uppercase tracking-wider text-[#C2512D] font-semibold">
                About Shaan Enterprises
              </div>
              <h3 className="text-xl font-bold text-[#16191D]">
                Workshop precision, delivered to your home.
              </h3>
              <p className="text-sm text-[#4A505C] leading-relaxed">
                From split ACs to washing machines and RO purifiers, our technicians
                diagnose the root fault on-site and quote spare parts only with your
                approval.
              </p>
              <ul className="space-y-1.5 text-xs text-[#2E333B] pt-1">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#183153]" />
                  Guest browsing in app without mandatory sign-up
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#183153]" />
                  Working days: Mon–Thu &amp; Sat–Sun (Closed Fridays)
                </li>
              </ul>
            </div>
            <Link
              to="/about"
              className="self-start px-4 py-2 bg-[#183153] hover:bg-[#11243E] text-white text-xs font-semibold rounded inline-flex items-center gap-2"
            >
              Read About Us
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="bg-white border border-[#DEDAD0] rounded-md p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="font-mono-tech text-xs uppercase tracking-wider text-[#C2512D] font-semibold">
                Transparent Pricing
              </div>
              <h3 className="text-xl font-bold text-[#16191D]">
                ₹450 Home Visit &amp; Adjustment Policy
              </h3>
              <p className="text-sm text-[#4A505C] leading-relaxed">
                Pay ₹450 for a technician visit and inspection. If you proceed with the
                repair, the full ₹450 is adjusted against your total bill (e.g., ₹1,500
                bill − ₹450 = ₹1,050 payable).
              </p>
              <div className="flex items-center gap-2 text-xs font-medium text-[#183153] bg-[#FAF9F6] border border-[#E8E5DC] px-3 py-2 rounded">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Spare parts &amp; additional repairs require customer approval.</span>
              </div>
            </div>
            <Link
              to="/visit-policy"
              className="self-start px-4 py-2 bg-[#C2512D] hover:bg-[#A94322] text-white text-xs font-semibold rounded inline-flex items-center gap-2"
            >
              View Full Billing Policy
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
