import { Link } from 'react-router-dom';
import { Check, ArrowRight, Download } from 'lucide-react';
import { COMPANY_INFO } from '../data/services';

export default function AboutPage() {
  return (
    <div className="bg-[#F6F5F1]">
      {/* Page Header */}
      <section className="border-b border-[#DEDAD0] bg-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-3">
          <div className="font-mono-tech text-xs uppercase tracking-wider text-[#C2512D] font-semibold">
            About {COMPANY_INFO.name}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#16191D]">
            Workshop precision, delivered to your home.
          </h1>
          <p className="text-sm sm:text-base text-[#4A505C] max-w-2xl leading-relaxed">
            Shaan Enterprises is a dedicated home appliance service and repair workshop
            built around clear pricing, skilled diagnostics, and reliable doorstep visits.
          </p>
        </div>
      </section>

      {/* Story + 4-Step Workflow */}
      <section className="py-14 border-b border-[#DEDAD0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="text-2xl font-bold text-[#16191D]">
              Why households trust Shaan Enterprises
            </h2>
            <p className="text-sm text-[#4A505C] leading-relaxed">
              Whether it is a split AC not cooling in peak summer, a washing machine
              making drum noise, or a geyser failing to heat, our technicians diagnose
              the root cause on-site before quoting any parts.
            </p>
            <ul className="space-y-3 text-sm text-[#2E333B]">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#183153] shrink-0 mt-0.5" />
                <span>
                  Browse services freely in our mobile app—sign in only when confirming
                  a booking.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#183153] shrink-0 mt-0.5" />
                <span>
                  Spare parts and repair estimates are always approved by you before work
                  begins.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#183153] shrink-0 mt-0.5" />
                <span>
                  Direct enquiry and feedback channel without needing an account.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#183153] shrink-0 mt-0.5" />
                <span>
                  Consistent schedule: {COMPANY_INFO.workingDays} ({COMPANY_INFO.hours}),
                  closed on Fridays.
                </span>
              </li>
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/services"
                className="px-4 py-2.5 bg-[#183153] hover:bg-[#11243E] text-white text-xs font-semibold rounded inline-flex items-center gap-2"
              >
                Explore Services
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/download-app"
                className="px-4 py-2.5 bg-white hover:bg-[#EAE7DF] border border-[#C9C3B8] text-[#16191D] text-xs font-semibold rounded inline-flex items-center gap-2"
              >
                <Download className="w-3.5 h-3.5" />
                Get Mobile App
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-[#DEDAD0] rounded-md p-6">
              <div className="font-mono-tech text-xs uppercase tracking-wider text-[#525866] mb-5">
                How a Home Visit Works
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  {
                    step: '01',
                    title: 'Choose Appliance & Issue',
                    desc: 'Select your appliance category or specific fault inside the Shaan Enterprises mobile app.',
                  },
                  {
                    step: '02',
                    title: 'Pick Your Preferred Date',
                    desc: 'Choose any working day (Monday–Thursday or Saturday–Sunday). Fridays are automatically closed.',
                  },
                  {
                    step: '03',
                    title: 'Technician Inspection (₹450)',
                    desc: 'Our technician visits your home, inspects the appliance, and gives a clear repair & parts quote.',
                  },
                  {
                    step: '04',
                    title: '₹450 Adjusted in Final Bill',
                    desc: 'Proceed with the repair and the full ₹450 inspection fee is deducted from your total service bill.',
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="border border-[#E8E5DC] bg-[#FAF9F6] p-4 rounded"
                  >
                    <div className="font-mono-tech text-xs font-semibold text-[#C2512D] mb-1.5">
                      STEP {item.step}
                    </div>
                    <h3 className="font-bold text-sm text-[#16191D] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#525866] leading-relaxed">{item.desc}</p>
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
