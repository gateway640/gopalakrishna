import React, { useState } from 'react';
import { Send, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { NURSERY_CONTACT } from '../../data/nurseryData';

export const BulkOrderSection: React.FC = () => {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [destination, setDestination] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Avenue Trees & Shade Trees');
  const [estimatedQuantity, setEstimatedQuantity] = useState('100 - 500 Plants');
  const [projectType, setProjectType] = useState('Commercial / Resort Landscape');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!phone.trim() || phone.trim().length < 8) {
      setErrorMsg('Please enter a valid telephone or WhatsApp number.');
      return;
    }
    if (!destination.trim()) {
      setErrorMsg('Please enter your project delivery city and state.');
      return;
    }

    setErrorMsg('');
    setSubmitted(true);
  };

  const generateWhatsAppUrl = () => {
    const text = `*WHOLESALE BULK ENQUIRY — KADIYAM PLANTS NURSERY*%0A%0A*Name:* ${name || 'Buyer'}%0A*Organization:* ${organization || 'Individual/Business'}%0A*Phone:* ${phone}%0A*Email:* ${email || 'Not provided'}%0A*Delivery City & State:* ${destination}%0A*Plant Category:* ${selectedCategory}%0A*Estimated Quantity:* ${estimatedQuantity}%0A*Project Type:* ${projectType}%0A*Additional Requirements:* ${notes || 'Standard wholesale inquiry'}`;
    return `https://wa.me/919866594908?text=${text}`;
  };

  return (
    <section id="bulk-quote" className="py-20 lg:py-28 bg-[#102F25] text-[#F4F1E7] relative overflow-hidden">
      {/* Ambient Botanical Illumination */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#1C4938]/40 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[450px] h-[450px] bg-[#0A1F18]/60 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-5 text-left">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D5E6A2] mb-3">
              DIRECT WHOLESALE DESK
            </div>

            <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.12]">
              Planning a Bulk Plant Purchase?
            </h2>

            <p className="mt-4 text-base text-[#E5E9E2]/85 leading-relaxed font-light">
              Share your plant list, approximate quantities, and delivery destination. Our agricultural nursery team will review availability, farm-gate batch rates, container truck sizing, and transit schedules.
            </p>

            <div className="mt-8 space-y-4 pt-6 border-t border-white/10 text-xs sm:text-sm text-[#E5E9E2]/85">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#D5E6A2] shrink-0 mt-0.5" />
                <span>Transparent farm-gate rates directly from Kadiyam acres with zero middleman surcharge.</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#D5E6A2] shrink-0 mt-0.5" />
                <span>Coordinated road freight in dedicated 20ft, 24ft, and 32ft ventilated container trucks.</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#D5E6A2] shrink-0 mt-0.5" />
                <span>GST tax invoices, interstate transit documentation, and e-way bill generation included.</span>
              </div>
            </div>

            <div className="mt-8 pt-2">
              <a
                href={NURSERY_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#1B5E20]/50 hover:bg-[#2E7D32] text-[#D5E6A2] hover:text-white border border-[#4CAF50]/30 transition-all duration-200 text-xs font-semibold"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c.97.53 1.771.82 2.796.82 3.18 0 5.767-2.587 5.768-5.766.001-3.182-2.585-5.767-5.768-5.767zm7.575 5.766c-.002 4.175-3.4 7.572-7.575 7.572-1.328 0-2.483-.344-3.528-.963l-4.143 1.087 1.107-4.041c-.689-1.096-1.011-2.298-1.01-3.655.002-4.175 3.4-7.572 7.576-7.572 4.174 0 7.573 3.398 7.573 7.572z"/>
                </svg>
                <span>Prefer to send your BOQ on WhatsApp? Chat with desk ↗</span>
              </a>
            </div>
          </div>

          {/* Right Form Column: Dark Translucent Botanical Glass Panel */}
          <div className="lg:col-span-7">
            <div className="bg-[#0D241B]/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 lg:p-10 border border-[rgba(235,245,221,0.22)] shadow-2xl">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <div>
                      <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold text-white">
                        Request Wholesale Quotation
                      </h3>
                      <p className="text-xs text-[#AAB8A9] mt-0.5">
                        Direct response within 2–4 hours during nursery working hours
                      </p>
                    </div>
                    <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono text-[#D5E6A2] bg-[#D5E6A2]/10 px-3 py-1 rounded-full border border-[#D5E6A2]/25">
                      <Sparkles className="w-3 h-3" /> Farm-Gate Rates
                    </span>
                  </div>

                  {errorMsg && (
                    <div className="p-3 rounded-xl bg-red-950/80 border border-red-800 text-xs text-red-200">
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div>
                      <label className="block text-xs font-medium text-[#E5E9E2] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Rajesh Sharma"
                        className="w-full text-xs px-3.5 py-2.5 bg-[#071712] rounded-xl border border-white/15 text-white placeholder-stone-500 focus:outline-none focus:border-[#D5E6A2] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#E5E9E2] mb-1.5">
                        Business / Organization
                      </label>
                      <input
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="e.g. GreenScape Infra / Farmhouse"
                        className="w-full text-xs px-3.5 py-2.5 bg-[#071712] rounded-xl border border-white/15 text-white placeholder-stone-500 focus:outline-none focus:border-[#D5E6A2] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#E5E9E2] mb-1.5">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +91 9876543210"
                        className="w-full text-xs px-3.5 py-2.5 bg-[#071712] rounded-xl border border-white/15 text-white placeholder-stone-500 focus:outline-none focus:border-[#D5E6A2] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#E5E9E2] mb-1.5">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. procurement@company.com"
                        className="w-full text-xs px-3.5 py-2.5 bg-[#071712] rounded-xl border border-white/15 text-white placeholder-stone-500 focus:outline-none focus:border-[#D5E6A2] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#E5E9E2] mb-1.5">
                        Delivery City & State *
                      </label>
                      <input
                        type="text"
                        required
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        placeholder="e.g. Hyderabad, Telangana"
                        className="w-full text-xs px-3.5 py-2.5 bg-[#071712] rounded-xl border border-white/15 text-white placeholder-stone-500 focus:outline-none focus:border-[#D5E6A2] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#E5E9E2] mb-1.5">
                        Primary Category
                      </label>
                      <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full text-xs px-3.5 py-2.5 bg-[#071712] rounded-xl border border-white/15 text-white focus:outline-none focus:border-[#D5E6A2] transition-colors"
                      >
                        <option value="Avenue Trees & Shade Trees">Avenue Trees & Shade Trees</option>
                        <option value="Fruit Plants & Commercial Grafts">Fruit Plants & Commercial Grafts</option>
                        <option value="Mature Palms & Cycads">Mature Palms & Cycads</option>
                        <option value="Flowering Shrubs">Flowering Shrubs</option>
                        <option value="Bamboo & Privacy Screening">Bamboo & Privacy Screening</option>
                        <option value="Ornamental Foliage & Shrubs">Ornamental Foliage & Shrubs</option>
                        <option value="Indoor Air-Purifying Plants">Indoor Air-Purifying Plants</option>
                        <option value="Mixed BOQ Variety List">Mixed BOQ Variety List</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#E5E9E2] mb-1.5">
                        Estimated Quantity
                      </label>
                      <select
                        value={estimatedQuantity}
                        onChange={(e) => setEstimatedQuantity(e.target.value)}
                        className="w-full text-xs px-3.5 py-2.5 bg-[#071712] rounded-xl border border-white/15 text-white focus:outline-none focus:border-[#D5E6A2] transition-colors"
                      >
                        <option value="50 - 100 Plants">50 - 100 Plants</option>
                        <option value="100 - 500 Plants">100 - 500 Plants</option>
                        <option value="500 - 2,000 Plants">500 - 2,000 Plants</option>
                        <option value="Full Truckload (3,000+ Plants)">Full Truckload (3,000+ Plants)</option>
                        <option value="Multiple Truckloads (Large Project)">Multiple Truckloads (Large Project)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#E5E9E2] mb-1.5">
                      Project Type
                    </label>
                    <select
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 bg-[#071712] rounded-xl border border-white/15 text-white focus:outline-none focus:border-[#D5E6A2] transition-colors"
                    >
                      <option value="Commercial / Resort Landscape">Hotel, Resort & Hospitality Landscape</option>
                      <option value="Residential Township / Gated Villas">Residential Township / Gated Community</option>
                      <option value="Farmhouse Orchard / Agro-Forestry">Farmhouse Orchard & Agro-Forestry</option>
                      <option value="Retail Plant Nursery Reselling">Retail Plant Nursery Reselling</option>
                      <option value="Highway / Municipal Green Belt">Highway / Municipal Green Belt</option>
                      <option value="Corporate Tech Campus / Bio-Wall">Corporate Tech Campus / Bio-Wall</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#E5E9E2] mb-1.5">
                      Additional Requirements / Plant Species List
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Mention specific plant names (e.g., 50 Foxtail Palms 12ft, 500 Bougainvilleas), expected delivery date, or site constraints..."
                      className="w-full text-xs px-3.5 py-2.5 bg-[#071712] rounded-xl border border-white/15 text-white placeholder-stone-500 focus:outline-none focus:border-[#D5E6A2] transition-colors"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="submit"
                      className="btn-primary w-full sm:flex-1 py-3 text-xs"
                    >
                      <Send className="w-4 h-4" />
                      <span>Request Wholesale Quotation</span>
                    </button>
                    
                    <a
                      href={generateWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#1B5E20]/50 hover:bg-[#2E7D32] text-[#D5E6A2] hover:text-white border border-[#4CAF50]/30 transition-all text-xs font-semibold"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c.97.53 1.771.82 2.796.82 3.18 0 5.767-2.587 5.768-5.766.001-3.182-2.585-5.767-5.768-5.767zm7.575 5.766c-.002 4.175-3.4 7.572-7.575 7.572-1.328 0-2.483-.344-3.528-.963l-4.143 1.087 1.107-4.041c-.689-1.096-1.011-2.298-1.01-3.655.002-4.175 3.4-7.572 7.576-7.572 4.174 0 7.573 3.398 7.573 7.572z"/>
                      </svg>
                      <span>Forward on WhatsApp</span>
                    </a>
                  </div>
                </form>
              ) : (
                <div className="py-8 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#D5E6A2]/20 text-[#D5E6A2] border border-[#D5E6A2]/40 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif-editorial text-2xl font-bold text-white">
                    Quotation Request Generated
                  </h3>
                  <p className="text-xs sm:text-sm text-[#E5E9E2]/85 max-w-md mx-auto leading-relaxed font-light">
                    Thank you, {name}. Our wholesale desk has registered your enquiry for <strong>{destination}</strong>. We will review our nursery stock and contact you at <span className="font-mono font-bold text-white">{phone}</span> shortly.
                  </p>

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={generateWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-xs py-2.5 px-6"
                    >
                      <span>Fast-Track on WhatsApp</span>
                    </a>

                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-xs text-[#AAB8A9] hover:text-white underline py-2 cursor-pointer"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
