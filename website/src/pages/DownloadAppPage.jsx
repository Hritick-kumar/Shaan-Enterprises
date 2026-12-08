import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { Download, ExternalLink, Check, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/services';

export default function DownloadAppPage() {
  const [searchParams] = useSearchParams();
  const selectedService = searchParams.get('service');
  const [apkNotice, setApkNotice] = useState(false);

  return (
    <div className="bg-[#F6F5F1]">
      {/* Page Header */}
      <section className="border-b border-[#DEDAD0] bg-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-3">
          <div className="font-mono-tech text-xs uppercase tracking-wider text-[#C2512D] font-semibold">
            Shaan Enterprises Mobile App
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#16191D]">
            Download the App &amp; Book Your Visit
          </h1>
          <p className="text-sm sm:text-base text-[#4A505C] max-w-2xl leading-relaxed">
            Scan the QR code with your phone camera or launch the interactive mobile
            application demo directly to browse services and request a home visit.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: QR & Download Actions */}
          <div className="lg:col-span-6 bg-white border border-[#D5D0C5] rounded-md overflow-hidden">
            <div className="bg-[#183153] text-white px-6 py-3.5 flex items-center justify-between">
              <span className="font-mono-tech text-xs uppercase tracking-wider">
                Customer Booking App
              </span>
              <span className="font-mono-tech text-xs text-[#B8C7DC]">
                {COMPANY_INFO.apkVersion}
              </span>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {selectedService && (
                <div className="bg-[#FAF9F6] border border-[#183153] rounded px-4 py-3 text-xs text-[#16191D]">
                  Selected service from catalogue:{' '}
                  <strong className="text-[#183153]">{selectedService}</strong>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="p-3.5 bg-white border border-[#DEDAD0] rounded shrink-0">
                  <QRCodeSVG
                    value={COMPANY_INFO.appUrl}
                    size={164}
                    level="M"
                    bgColor="#FFFFFF"
                    fgColor="#16191D"
                  />
                </div>
                <div className="space-y-2.5 text-center sm:text-left">
                  <h2 className="font-bold text-lg text-[#16191D]">
                    Scan QR Code to Open App
                  </h2>
                  <p className="text-xs text-[#525866] leading-relaxed">
                    Point your Android or iOS camera at this QR code to open the
                    Shaan Enterprises booking interface on your phone.
                  </p>
                </div>
              </div>

              {apkNotice && (
                <div className="bg-[#FFF7ED] border border-[#FDBA74] text-[#9A3412] rounded px-4 py-3 text-xs leading-relaxed">
                  <strong>Demo Mode:</strong> The signed Android APK will be hosted here
                  once backend APIs are connected. Click{' '}
                  <strong>Open Mobile App Demo</strong> below to preview the full mobile
                  experience right now.
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-3">
                <a
                  href={COMPANY_INFO.appUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="py-3 px-4 bg-[#C2512D] hover:bg-[#A94322] text-white text-xs font-semibold rounded text-center inline-flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open Mobile App Demo
                </a>
                <button
                  onClick={() => setApkNotice(true)}
                  className="py-3 px-4 bg-[#F6F5F1] hover:bg-[#EAE7DF] text-[#16191D] border border-[#D5D0C5] text-xs font-semibold rounded inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Download Android APK
                </button>
              </div>
            </div>
          </div>

          {/* Right: What's Inside the App */}
          <div className="lg:col-span-6 space-y-5">
            <div className="bg-white border border-[#DEDAD0] rounded-md p-6 space-y-4">
              <div className="font-mono-tech text-xs uppercase tracking-wider text-[#525866]">
                Inside the Mobile App
              </div>
              <h2 className="text-xl font-bold text-[#16191D]">
                Everything you need to book &amp; track a visit
              </h2>
              <ul className="space-y-3 text-sm text-[#2E333B]">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#183153] shrink-0 mt-0.5" />
                  <span>
                    <strong>4-Tab Navigation:</strong> Home, Services (10 categories),
                    Repair (common faults), and Enquiry &amp; Feedback.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#183153] shrink-0 mt-0.5" />
                  <span>
                    <strong>Smart Date Picker:</strong> Select your preferred date—Fridays
                    (weekly holiday) are automatically disabled.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#183153] shrink-0 mt-0.5" />
                  <span>
                    <strong>Booking Reference &amp; Tracking:</strong> Receive an instant
                    reference number (e.g. <code className="font-mono-tech">SE-2026-1042</code>)
                    and view status updates in My Bookings.
                  </span>
                </li>
              </ul>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/services"
                  className="px-4 py-2 bg-[#183153] hover:bg-[#11243E] text-white text-xs font-semibold rounded inline-flex items-center gap-1.5"
                >
                  Browse Services
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/visit-policy"
                  className="px-4 py-2 bg-white hover:bg-[#EAE7DF] border border-[#C9C3B8] text-[#16191D] text-xs font-semibold rounded"
                >
                  Read ₹450 Visit Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
