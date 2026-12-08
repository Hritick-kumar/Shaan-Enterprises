import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, CalendarX, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/services';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="bg-[#F6F5F1]">
      {/* Page Header */}
      <section className="border-b border-[#DEDAD0] bg-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-3">
          <div className="font-mono-tech text-xs uppercase tracking-wider text-[#C2512D] font-semibold">
            Contact &amp; Support
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#16191D]">
            Reach Shaan Enterprises
          </h1>
          <p className="text-sm sm:text-base text-[#4A505C] max-w-2xl leading-relaxed">
            Have a question about an appliance, spare-part pricing, or an existing home
            visit? Call our workshop or send an enquiry below.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8">
          {/* Left: Workshop Details */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white border border-[#DEDAD0] rounded-md p-6 space-y-4 text-sm">
              <div className="font-mono-tech text-xs uppercase tracking-wider text-[#525866]">
                Workshop Details
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C2512D] shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-[#16191D]">Address</div>
                  <p className="text-xs text-[#525866] mt-0.5 leading-relaxed">
                    {COMPANY_INFO.address}, {COMPANY_INFO.city}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#C2512D] shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-[#16191D]">Phone</div>
                  <p className="text-xs font-mono-tech text-[#525866] mt-0.5">
                    {COMPANY_INFO.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#C2512D] shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-[#16191D]">Email</div>
                  <p className="text-xs font-mono-tech text-[#525866] mt-0.5">
                    {COMPANY_INFO.supportEmail}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#EAE7DF] space-y-2 text-xs">
                <div className="flex items-center gap-2 text-[#16191D]">
                  <Clock className="w-4 h-4 text-[#183153]" />
                  <span>
                    {COMPANY_INFO.workingDays} · {COMPANY_INFO.hours}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[#C2512D] font-medium">
                  <CalendarX className="w-4 h-4" />
                  <span>{COMPANY_INFO.holiday}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="bg-white border border-[#DEDAD0] rounded-md p-8 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#065F46] mx-auto" />
                <h2 className="font-bold text-lg text-[#16191D]">Enquiry Received</h2>
                <p className="text-xs text-[#525866] max-w-md mx-auto">
                  Thank you for contacting Shaan Enterprises. This is a demo form—no
                  backend message was sent.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 bg-[#183153] text-white text-xs font-semibold rounded cursor-pointer"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="bg-white border border-[#DEDAD0] rounded-md p-6 space-y-4"
              >
                <div className="font-mono-tech text-xs uppercase tracking-wider text-[#525866]">
                  Send an Enquiry
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#3D434E] mb-1">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Enter your name"
                      className="w-full px-3 py-2 text-xs bg-[#FAF9F6] border border-[#D5D0C5] rounded focus:outline-none focus:border-[#183153]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#3D434E] mb-1">
                      Mobile Number *
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="10-digit mobile"
                      className="w-full px-3 py-2 text-xs bg-[#FAF9F6] border border-[#D5D0C5] rounded focus:outline-none focus:border-[#183153]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#3D434E] mb-1">
                      Email (Optional)
                    </label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      className="w-full px-3 py-2 text-xs bg-[#FAF9F6] border border-[#D5D0C5] rounded focus:outline-none focus:border-[#183153]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#3D434E] mb-1">
                      Enquiry Type
                    </label>
                    <select className="w-full px-3 py-2 text-xs bg-[#FAF9F6] border border-[#D5D0C5] rounded focus:outline-none focus:border-[#183153]">
                      <option>Service &amp; Repair Enquiry</option>
                      <option>₹450 Visit Charge Question</option>
                      <option>Feedback / Suggestion</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#3D434E] mb-1">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Write your message or appliance issue..."
                    className="w-full px-3 py-2 text-xs bg-[#FAF9F6] border border-[#D5D0C5] rounded focus:outline-none focus:border-[#183153]"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#183153] hover:bg-[#11243E] text-white text-xs font-semibold rounded cursor-pointer"
                >
                  Submit Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
