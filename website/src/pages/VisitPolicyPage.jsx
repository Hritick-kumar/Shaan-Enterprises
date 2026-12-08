import { Link } from 'react-router-dom';
import { ShieldCheck, Check, CalendarX, ArrowRight, Smartphone } from 'lucide-react';

export default function VisitPolicyPage() {
  return (
    <div className="bg-[#F6F5F1]">
      {/* Page Header */}
      <section className="border-b border-[#DEDAD0] bg-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-3">
          <div className="font-mono-tech text-xs uppercase tracking-wider text-[#C2512D] font-semibold">
            Transparent Billing Policy
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#16191D]">
            ₹450 Home Visit &amp; Service Cost Adjustment
          </h1>
          <p className="text-sm sm:text-base text-[#4A505C] max-w-2xl leading-relaxed">
            Our inspection pricing is straightforward so you know exactly how visit
            charges, repair estimates, and spare parts are billed.
          </p>
        </div>
      </section>

      {/* Policy Details + Worked Example */}
      <section className="py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white border border-[#DEDAD0] rounded-md divide-y divide-[#E8E5DC] text-sm">
              <div className="p-5 flex items-start gap-3.5">
                <ShieldCheck className="w-5 h-5 text-[#183153] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[#16191D]">
                    Standard Inspection Charge: ₹450
                  </div>
                  <p className="text-xs text-[#525866] mt-1 leading-relaxed">
                    Covers the technician&apos;s home visit and complete initial
                    inspection of your appliance.
                  </p>
                </div>
              </div>

              <div className="p-5 flex items-start gap-3.5">
                <Check className="w-5 h-5 text-[#183153] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[#16191D]">
                    100% Adjusted Against Service Bill
                  </div>
                  <p className="text-xs text-[#525866] mt-1 leading-relaxed">
                    If you proceed with the recommended service or repair, the full ₹450
                    is deducted from your total service bill.
                  </p>
                </div>
              </div>

              <div className="p-5 flex items-start gap-3.5">
                <CalendarX className="w-5 h-5 text-[#C2512D] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[#16191D]">
                    If You Decline Repair After Inspection
                  </div>
                  <p className="text-xs text-[#525866] mt-1 leading-relaxed">
                    If you choose not to proceed after the inspection, the ₹450 visit
                    charge remains non-refundable. Spare parts or additional repairs are
                    always quoted separately for your approval.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/download-app"
                className="px-5 py-2.5 bg-[#C2512D] hover:bg-[#A94322] text-white text-xs font-semibold rounded inline-flex items-center gap-2"
              >
                <Smartphone className="w-4 h-4" />
                Book Home Visit via App
              </Link>
              <Link
                to="/contact"
                className="px-5 py-2.5 bg-white hover:bg-[#EAE7DF] border border-[#C9C3B8] text-[#16191D] text-xs font-semibold rounded inline-flex items-center gap-2"
              >
                Ask a Billing Question
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white border border-[#183153] rounded-md overflow-hidden">
              <div className="bg-[#183153] text-white px-5 py-3.5 flex items-center justify-between">
                <span className="font-semibold text-sm">Worked Billing Example</span>
                <span className="font-mono-tech text-xs text-[#B8C7DC]">SAMPLE</span>
              </div>
              <div className="p-5 space-y-3 text-sm">
                <div className="flex items-center justify-between py-2 border-b border-[#EAE7DF]">
                  <span className="text-[#4A505C]">Home visit charge paid</span>
                  <span className="font-mono-tech font-medium text-[#16191D]">₹450</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[#EAE7DF]">
                  <span className="text-[#4A505C]">Total service / repair cost</span>
                  <span className="font-mono-tech font-medium text-[#16191D]">
                    ₹1,500
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[#EAE7DF]">
                  <span className="text-[#C2512D] font-medium">
                    Home visit charge adjustment
                  </span>
                  <span className="font-mono-tech font-semibold text-[#C2512D]">
                    −₹450
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="font-bold text-[#16191D]">Final amount payable</span>
                  <span className="font-mono-tech text-lg font-bold text-[#183153]">
                    ₹1,050
                  </span>
                </div>
              </div>
              <div className="bg-[#FAF9F6] border-t border-[#E8E5DC] px-5 py-3 text-[11px] text-[#525866]">
                Working Days: Mon–Thu &amp; Sat–Sun. Friday is a weekly holiday.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
