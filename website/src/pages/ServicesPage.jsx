import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Wrench, ArrowRight, ShoppingBag } from 'lucide-react';
import { APPLIANCE_CATEGORIES, RATE_CARD, PRODUCTS_CATALOG } from '../data/services';
import ApplianceLogo from '../components/ApplianceLogo';

export default function ServicesPage() {
  const [catalogMode, setCatalogMode] = useState('all'); // 'all' | 'service' | 'repair'

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="border-b border-[#DFDBD0] bg-[#F7F5F0] py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="font-mono-tech text-xs uppercase tracking-wider text-[#B85028] font-semibold">
              Service, Repairing &amp; Products
            </div>
            <h1 className="font-display text-3xl sm:text-4xl text-[#0F1F38]">
              Appliance Services &amp; Rate Card
            </h1>
            <p className="text-sm text-[#4B5260] max-w-xl">
              Covering AC, Coolers, Fridge, Washing Machines, Micro Ovens, Geysers, RO
              Purifiers, and Speakers across Dehradun, Doiwala &amp; Vikasnagar.
            </p>
          </div>

          <div className="inline-flex border border-[#D4CFC2] rounded bg-white p-1 self-start">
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
                    ? 'bg-[#0F1F38] text-white'
                    : 'text-[#4B5260] hover:text-[#0F1F38]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Standard Rate Card */}
      <section className="py-10 border-b border-[#DFDBD0] bg-[#FAF9F6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="font-mono-tech text-xs uppercase tracking-wider text-[#0F1F38] font-semibold mb-4">
            Fixed Service Tariff
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {RATE_CARD.map((r) => (
              <div
                key={r.item}
                className="bg-white border border-[#DFDBD0] rounded p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="font-bold text-xs text-[#0F1F38] leading-snug">
                    {r.item}
                  </div>
                  <div className="text-[11px] text-[#555D6B] mt-1">{r.note}</div>
                </div>
                <div className="font-mono-tech text-lg font-bold text-[#B85028] mt-3">
                  {r.price}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 border-b border-[#DFDBD0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {APPLIANCE_CATEGORIES.map((item) => (
              <div
                key={item.id}
                className="border border-[#DFDBD0] bg-[#FAF9F6] hover:bg-white rounded-md p-5 flex flex-col justify-between hover:border-[#0F1F38] transition-all"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="w-12 h-12 bg-white border border-[#DFDBD0] rounded overflow-hidden shrink-0">
                      <ApplianceLogo id={item.id} alt={item.name} className="w-full h-full" />
                    </div>
                    <span className="font-mono-tech text-[11px] px-2 py-0.5 bg-white border border-[#DFDBD0] text-[#B85028] font-semibold rounded-xs">
                      {item.baseEstimate}
                    </span>
                  </div>

                  <h2 className="font-bold text-base text-[#0F1F38]">{item.name}</h2>
                  <p className="text-xs text-[#555D6B] mt-1.5 leading-relaxed">
                    {item.shortDesc}
                  </p>

                  {(catalogMode === 'all' || catalogMode === 'service') && (
                    <div className="mt-4 pt-3 border-t border-[#E6E2D8]">
                      <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#555D6B] mb-1.5">
                        Servicing Options
                      </div>
                      <ul className="space-y-1 text-xs text-[#2E333B]">
                        {item.services.map((s) => (
                          <li key={s} className="flex items-center gap-1.5">
                            <span className="w-1 h-1 bg-[#0F1F38] rounded-xs shrink-0" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {(catalogMode === 'all' || catalogMode === 'repair') && (
                    <div className="mt-3 pt-3 border-t border-[#E6E2D8]">
                      <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#B85028] mb-1.5">
                        Common Faults Handled
                      </div>
                      <ul className="space-y-1 text-xs text-[#2E333B]">
                        {item.commonIssues.map((issue) => (
                          <li key={issue} className="flex items-center gap-1.5">
                            <span className="w-1 h-1 bg-[#B85028] rounded-xs shrink-0" />
                            {issue}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <Link
                  to={`/download-app?service=${encodeURIComponent(item.name)}`}
                  className="mt-5 w-full py-2.5 px-3 bg-white hover:bg-[#0F1F38] text-[#0F1F38] hover:text-white border border-[#C9C3B8] hover:border-[#0F1F38] text-xs font-semibold rounded transition-colors flex items-center justify-between"
                >
                  <span>Book Home Visit or Shop Repair</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
          ))}
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-12 bg-[#F7F5F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#B85028] font-semibold mb-2">
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Products &amp; Genuine Spares</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl text-[#0F1F38] mb-6">
            Available via Shaan Care
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRODUCTS_CATALOG.map((prod) => (
              <div
                key={prod.id}
                className="bg-white border border-[#DFDBD0] rounded-md overflow-hidden flex flex-col justify-between hover:border-[#0F1F38] transition-all"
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
                    Request in App →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
