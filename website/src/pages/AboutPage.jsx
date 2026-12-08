import { Link } from 'react-router-dom';
import { Check, ArrowRight, Download, MapPin } from 'lucide-react';
import { COMPANY_INFO, SERVICE_AREAS } from '../data/services';

export default function AboutPage() {
  return (
    <div className="bg-[#F7F5F0]">
      <section className="border-b border-[#DFDBD0] bg-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-3">
          <div className="font-mono-tech text-xs uppercase tracking-wider text-[#B85028] font-semibold">
            About {COMPANY_INFO.brandName} · {COMPANY_INFO.name}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl text-[#0F1F38]">
            Workshop precision, delivered to your home.
          </h1>
          <p className="text-sm sm:text-base text-[#4B5260] max-w-2xl leading-relaxed">
            Shaan Care (by Shaan Enterprises) is a dedicated home appliance service,
            repair, and spare-parts workshop serving {SERVICE_AREAS.join(', ')}.
          </p>
        </div>
      </section>

      <section className="py-14 border-b border-[#DFDBD0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display text-2xl text-[#0F1F38]">
              Why households trust Shaan Care
            </h2>
            <p className="text-sm text-[#4B5260] leading-relaxed">
              From AC Wash &amp; Dry servicing to Washing Machines, Fridges, RO
              Purifiers, Geysers, Micro Ovens, Coolers, and Speakers, our technicians
              diagnose the root fault before quoting any spare parts.
            </p>
            <ul className="space-y-3 text-sm text-[#2E333B]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B85028] shrink-0 mt-0.5" />
                <span>
                  Service coverage across <strong>{SERVICE_AREAS.join(', ')}</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0F1F38] shrink-0 mt-0.5" />
                <span>
                  Choose <strong>Online Home Visit (₹450)</strong> or{' '}
                  <strong>Book Repair at Shop</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0F1F38] shrink-0 mt-0.5" />
                <span>
                  Open {COMPANY_INFO.workingDays} ({COMPANY_INFO.hours}) · Friday
                  Weekly Off.
                </span>
              </li>
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/services"
                className="px-4 py-2.5 bg-[#0F1F38] hover:bg-[#193258] text-white text-xs font-semibold rounded inline-flex items-center gap-2"
              >
                Explore Services &amp; Rates
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/download-app"
                className="px-4 py-2.5 bg-white hover:bg-[#EAE7DF] border border-[#C9C3B8] text-[#0F1F38] text-xs font-semibold rounded inline-flex items-center gap-2"
              >
                <Download className="w-3.5 h-3.5" />
                Get Shaan Care App
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-[#DFDBD0] rounded-md p-6">
              <div className="font-mono-tech text-xs uppercase tracking-wider text-[#555D6B] mb-5">
                How Booking Works
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  {
                    step: '01',
                    title: 'Select Service or Product',
                    desc: 'Pick AC, Cooler, Fridge, Washing Machine, Micro Oven, Geyser, RO Purifier, Speaker, or a Product.',
                  },
                  {
                    step: '02',
                    title: 'Choose Home Visit or Shop',
                    desc: 'Book an Online Home Visit (₹450) in Dehradun, Doiwala, or Vikasnagar, or drop off at our shop.',
                  },
                  {
                    step: '03',
                    title: 'Pick Date (8 AM – 6 PM)',
                    desc: 'Select any working day Saturday–Thursday. Fridays are automatically marked as weekly off.',
                  },
                  {
                    step: '04',
                    title: '₹450 Adjusted in Final Bill',
                    desc: 'Proceed with the repair and the ₹450 inspection charge is adjusted against your total service bill.',
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="border border-[#E8E5DC] bg-[#FAF9F6] p-4 rounded"
                  >
                    <div className="font-mono-tech text-xs font-semibold text-[#B85028] mb-1.5">
                      STEP {item.step}
                    </div>
                    <h3 className="font-bold text-sm text-[#0F1F38] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#555D6B] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
