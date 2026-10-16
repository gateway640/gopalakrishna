import React from 'react';
import { Award, CheckCircle, Compass, Droplet, Layers, ShieldCheck, Truck } from 'lucide-react';
import { Link } from '../../context/RouterContext';

export const WhyKadiyamSection: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-[#FAF8F5] border-b border-[#E1E5DC]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="text-xs font-bold uppercase tracking-widest text-[#356B4B] mb-2">
            HORTICULTURAL ADVANTAGE
          </div>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#173F32]">
            Why Source Plants from Kadiyam?
          </h2>
          <p className="mt-3 text-base text-[#60685F] font-normal leading-relaxed">
            Understanding the natural, agricultural, and logistics advantages of India’s premier nursery delta — and how Sri Gopala Krishna Nursery coordinates project-scale supply.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Left Column: Natural Kadiyam Delta Ecosystem */}
          <div className="bg-white rounded-2xl p-8 border border-[#E1E5DC] shadow-sm space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-[#E1E5DC]">
              <div className="w-10 h-10 rounded-lg bg-[#DCE6D8] flex items-center justify-center text-[#173F32]">
                <Droplet className="w-5 h-5 text-[#356B4B]" />
              </div>
              <div>
                <h3 className="font-serif-editorial text-xl font-bold text-[#173F32]">
                  The Kadiyam Delta Ecosystem
                </h3>
                <div className="text-xs text-[#60685F]">Natural advantages of the Godavari River basin</div>
              </div>
            </div>

            <p className="text-sm text-[#60685F] leading-relaxed">
              Situated between Rajahmundry and the Bay of Bengal, Kadiyam benefits from thousands of years of alluvial soil deposition from the sacred Godavari river. This natural silt provides:
            </p>

            <ul className="space-y-3 text-xs sm:text-sm text-[#242923]">
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#356B4B] shrink-0 mt-0.5" />
                <span><strong>High Organic Humus:</strong> Nutrient-dense soil that stimulates rapid root branching and fine capillary feeder root development.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#356B4B] shrink-0 mt-0.5" />
                <span><strong>Shallow Fresh Water Table:</strong> Year-round hydration ensuring plants never experience prolonged moisture drought stress during propagation.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#356B4B] shrink-0 mt-0.5" />
                <span><strong>Generational Propagation Skills:</strong> Traditional grafting, budding, and air-layering expertise passed down through families for over a century.</span>
              </li>
            </ul>
          </div>

          {/* Right Column: Sri Gopala Krishna Nursery Operational Capabilities */}
          <div className="bg-white rounded-2xl p-8 border border-[#E1E5DC] shadow-sm space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-[#E1E5DC]">
              <div className="w-10 h-10 rounded-lg bg-[#173F32] flex items-center justify-center text-white">
                <ShieldCheck className="w-5 h-5 text-[#B86B45]" />
              </div>
              <div>
                <h3 className="font-serif-editorial text-xl font-bold text-[#173F32]">
                  Sri Gopala Krishna Nursery Capabilities
                </h3>
                <div className="text-xs text-[#60685F]">How our nursery manages your project orders</div>
              </div>
            </div>

            <p className="text-sm text-[#60685F] leading-relaxed">
              Beyond regional benefits, our nursery provides structured commercial procurement services to make out-of-state ordering seamless:
            </p>

            <ul className="space-y-3 text-xs sm:text-sm text-[#242923]">
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#356B4B] shrink-0 mt-0.5" />
                <span><strong>Availability Confirmation:</strong> We verify physical stock in our nursery acres before accepting payments to ensure zero site substitutions.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#356B4B] shrink-0 mt-0.5" />
                <span><strong>Dedicated Highway Logistics:</strong> Direct container truck dispatches via NH-16 with certified root-wrapping and transit passes.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#356B4B] shrink-0 mt-0.5" />
                <span><strong>Horticultural Consultation:</strong> Advice on species hardiness, soil conditioning, and microclimates across South, Central, and North India.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Informational Callout */}
        <div className="mt-12 p-6 rounded-xl bg-[#DCE6D8]/40 border border-[#DCE6D8] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <div className="text-sm font-bold text-[#173F32]">
              Planning a visit to Kadiyam nurseries?
            </div>
            <div className="text-xs text-[#60685F] mt-0.5">
              Our nursery is located 14 km from Rajahmundry Railway Station (RJY) and 22 km from Rajahmundry Airport (RJA). Project visits welcome 7 days a week.
            </div>
          </div>
          <Link href="/contact/" className="btn-secondary whitespace-nowrap text-xs min-h-[42px] py-2 px-5">
            Get Location Directions
          </Link>
        </div>
      </div>
    </section>
  );
};
