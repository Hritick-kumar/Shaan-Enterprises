import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Wrench, ArrowRight } from 'lucide-react';
import { APPLIANCE_CATEGORIES } from '../data/services';
import { ICON_MAP } from '../components/IconMap';

export default function ServicesPage() {
  const [catalogMode, setCatalogMode] = useState('all'); // 'all' | 'service' | 'repair'

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="border-b border-[#DEDAD0] bg-[#F6F5F1] py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="font-mono-tech text-xs uppercase tracking-wider text-[#C2512D] font-semibold">
              Service &amp; Repair Catalogue
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#16191D]">
              All 10 Appliance Categories
            </h1>
            <p className="text-sm text-[#4A505C] max-w-xl">
              Explore preventive servicing and common fault diagnostics. Tap any
              category to book a technician home visit via our mobile app.
            </p>
          </div>

          <div className="inline-flex border border-[#D5D0C5] rounded bg-white p-1 self-start">
            {[
              { id: 'all', label: 'All Details' },
              { id: 'service', label: 'Servicing' },
              { id: 'repair', label: 'Common Repairs' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCatalogMode(tab.id)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-xs transition-colors cursor-pointer ${
                  catalogMode === tab.id
                    ? 'bg-[#183153] text-white'
                    : 'text-[#4A505C] hover:text-[#16191D]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {APPLIANCE_CATEGORIES.map((item) => {
            const Icon = ICON_MAP[item.id] || Wrench;
            return (
              <div
                key={item.id}
                className="border border-[#DEDAD0] bg-[#FAF9F6] rounded-md p-5 flex flex-col justify-between hover:border-[#183153] transition-colors"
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

                  <h2 className="font-bold text-base text-[#16191D]">{item.name}</h2>
                  <p className="text-xs text-[#525866] mt-1.5 leading-relaxed">
                    {item.shortDesc}
                  </p>

                  {(catalogMode === 'all' || catalogMode === 'service') && (
                    <div className="mt-4 pt-3 border-t border-[#E6E2D8]">
                      <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#525866] mb-1.5">
                        Servicing Options
                      </div>
                      <ul className="space-y-1 text-xs text-[#2E333B]">
                        {item.services.map((s) => (
                          <li key={s} className="flex items-center gap-1.5">
                            <span className="w-1 h-1 bg-[#183153] rounded-xs shrink-0" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {(catalogMode === 'all' || catalogMode === 'repair') && (
                    <div className="mt-3 pt-3 border-t border-[#E6E2D8]">
                      <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#C2512D] mb-1.5">
                        Common Faults Handled
                      </div>
                      <ul className="space-y-1 text-xs text-[#2E333B]">
                        {item.commonIssues.map((issue) => (
                          <li key={issue} className="flex items-center gap-1.5">
                            <span className="w-1 h-1 bg-[#C2512D] rounded-xs shrink-0" />
                            {issue}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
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
      </section>
    </div>
  );
}
