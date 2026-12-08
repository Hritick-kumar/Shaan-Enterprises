import { Link } from 'react-router-dom';
import { ShieldCheck, Check, CalendarX, ArrowRight, Smartphone } from 'lucide-react';
import { COMPANY_INFO } from '../data/services';

export default function VisitPolicyPage() {
  return (
    <div className="bg-[#F7F5F0]">
      <section className="border-b border-[#DFDBD0] bg-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-3">
          <div className="font-mono-tech text-xs uppercase tracking-wider text-[#B85028] font-semibold">
            Transparent Billing Policy
          </div>
          <h1 className="font-display text-3xl sm:text-4xl text-[#0F1F38]">
            ₹450 Visiting Charge &amp; Adjustment Policy
          </h1>
          <p className="text-sm sm:text-base text-[#4B5260] max-w-2xl leading-relaxed">
            Clear inspection pricing for all home visits across {COMPANY_INFO.areas}.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white border border-[#DFDBD0] rounded-md divide-y divide-[#E8E5DC] text-sm">
              <div className="p-5 flex items-start gap-3.5">
                <ShieldCheck className="w-5 h-5 text-[#0F1F38] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[#0F1F38]">
                    Visiting Charge: ₹450 / visit (Non-Refundable)
                  </div>
                  <p className="text-xs text-[#555D6B] mt-1 leading-relaxed">
                    Covers the technician&apos;s doorstep visit and complete initial
                    inspection of your appliance.
                  </p>
                </div>
              </div>

              <div className="p-5 flex items-start gap-3.5">
                <Check className="w-5 h-5 text-[#0F1F38] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[#0F1F38]">
                    Adjusted Against Total Service Bill
                  </div>
                  <p className="text-xs text-[#555D6B] mt-1 leading-relaxed">
                    If you proceed with the recommended service or repair, the ₹450 visit
                    charge is deducted from your total service bill.
                  </p>
                </div>
              </div>

              <div className="p-5 flex items-start gap-3.5">
                <CalendarX className="w-5 h-5 text-[#B85028] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[#0F1F38]">
                    If You Decline After Inspection
                  </div>
                  <p className="text-xs text-[#555D6B] mt-1 leading-relaxed">
                    If you choose not to proceed after inspection, the ₹450 visiting
                    charge remains non-refundable. Alternatively, you can{' '}
                    <strong>Book Repair at Shop</strong> to drop off your appliance
                    directly.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/download-app"
                className="px-5 py-2.5 bg-[#B85028] hover:bg-[#9E421F] text-white text-xs font-semibold rounded inline-flex items-center gap-2"
              >
                <Smartphone className="w-4 h-4" />
                Book Home Visit via App
              </Link>
              <Link
                to="/contact"
                className="px-5 py-2.5 bg-white hover:bg-[#EAE7DF] border border-[#C9C3B8] text-[#0F1F38] text-xs font-semibold rounded inline-flex items-center gap-2"
              >
                Ask a Question
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white border border-[#0F1F38] rounded-md overflow-hidden">
              <div className="bg-[#0F1F38] text-white px-5 py-3.5 flex items-center justify-between">
                <span className="font-semibold text-sm">Worked Billing Example</span>
                <span className="font-mono-tech text-xs text-[#E3A857]">SAMPLE</span>
              </div>
              <div className="p-5 space-y-3 text-sm">
                <div className="flex items-center justify-between py-2 border-b border-[#EAE7DF]">
                  <span className="text-[#4B5260]">Home visit charge paid</span>
                  <span className="font-mono-tech font-medium text-[#0F1F38]">₹450</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[#EAE7DF]">
                  <span className="text-[#4B5260]">Total service / repair cost</span>
                  <span className="font-mono-tech font-medium text-[#0F1F38]">
                    ₹1,500
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[#EAE7DF]">
                  <span className="text-[#B85028] font-medium">
                    Home visit charge adjustment
                  </span>
                  <span className="font-mono-tech font-semibold text-[#B85028]">
                    −₹450
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="font-bold text-[#0F1F38]">Final amount payable</span>
                  <span className="font-mono-tech text-lg font-bold text-[#0F1F38]">
                    ₹1,050
                  </span>
                </div>
              </div>
              <div className="bg-[#FAF9F6] border-t border-[#E8E5DC] px-5 py-3 text-[11px] text-[#555D6B]">
                Open {COMPANY_INFO.workingDays} ({COMPANY_INFO.hours}) ·{' '}
                {COMPANY_INFO.holiday}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
