import React, { useState } from 'react';
import { ShoppingBag, Send, MessageCircle, CheckCircle2, ShieldCheck } from 'lucide-react';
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
    <section id="bulk-quote" className="py-16 lg:py-24 bg-[#173F32] text-white relative overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-5 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#B86B45] text-xs font-semibold uppercase tracking-wider mb-4 border border-white/10">
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>DIRECT WHOLESALE DESK</span>
            </div>

            <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F7F5EE] leading-tight">
              Planning a Bulk Plant Purchase?
            </h2>

            <p className="mt-4 text-base text-stone-200 leading-relaxed font-light">
              Share your plant list, approximate quantities and delivery destination. Our team can review your requirements and discuss availability, quotation and transportation.
            </p>

            <div className="mt-8 space-y-4 pt-6 border-t border-emerald-800/60 text-xs text-stone-300">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Transparent farm-gate rates directly from Kadiyam acres with zero middleman surcharge.</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Coordinated road freight in dedicated 20ft, 24ft, and 32ft ventilated container trucks.</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>GST tax invoices, interstate transit documentation, and e-way bill generation included.</span>
              </div>
            </div>

            <div className="mt-8 pt-4">
              <a
                href={NURSERY_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp text-xs"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Prefer to send your BOQ on WhatsApp?</span>
              </a>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-[#123328] rounded-2xl p-6 sm:p-8 lg:p-10 border border-emerald-900/60 shadow-2xl">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  <h3 className="font-serif-editorial text-xl font-bold text-white mb-2">
                    Request Wholesale Quotation
                  </h3>

                  {errorMsg && (
                    <div className="p-3 rounded-lg bg-red-950/80 border border-red-800 text-xs text-red-200">
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Rajesh Sharma"
                        className="w-full text-xs px-3.5 py-2.5 bg-[#0A1F18] rounded-lg border border-emerald-900 text-white placeholder-stone-500 focus:outline-none focus:ring-1 focus:ring-[#B86B45]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1">
                        Business / Organization
                      </label>
                      <input
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="e.g. GreenScape Infra / Farmhouse"
                        className="w-full text-xs px-3.5 py-2.5 bg-[#0A1F18] rounded-lg border border-emerald-900 text-white placeholder-stone-500 focus:outline-none focus:ring-1 focus:ring-[#B86B45]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +91 9876543210"
                        className="w-full text-xs px-3.5 py-2.5 bg-[#0A1F18] rounded-lg border border-emerald-900 text-white placeholder-stone-500 focus:outline-none focus:ring-1 focus:ring-[#B86B45]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. procurement@company.com"
                        className="w-full text-xs px-3.5 py-2.5 bg-[#0A1F18] rounded-lg border border-emerald-900 text-white placeholder-stone-500 focus:outline-none focus:ring-1 focus:ring-[#B86B45]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1">
                        Delivery City & State *
                      </label>
                      <input
                        type="text"
                        required
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        placeholder="e.g. Hyderabad, Telangana"
                        className="w-full text-xs px-3.5 py-2.5 bg-[#0A1F18] rounded-lg border border-emerald-900 text-white placeholder-stone-500 focus:outline-none focus:ring-1 focus:ring-[#B86B45]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1">
                        Primary Category
                      </label>
                      <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full text-xs px-3.5 py-2.5 bg-[#0A1F18] rounded-lg border border-emerald-900 text-white focus:outline-none focus:ring-1 focus:ring-[#B86B45]"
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
                      <label className="block text-xs font-semibold text-stone-300 mb-1">
                        Estimated Quantity
                      </label>
                      <select
                        value={estimatedQuantity}
                        onChange={(e) => setEstimatedQuantity(e.target.value)}
                        className="w-full text-xs px-3.5 py-2.5 bg-[#0A1F18] rounded-lg border border-emerald-900 text-white focus:outline-none focus:ring-1 focus:ring-[#B86B45]"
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
                    <label className="block text-xs font-semibold text-stone-300 mb-1">
                      Project Type
                    </label>
                    <select
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 bg-[#0A1F18] rounded-lg border border-emerald-900 text-white focus:outline-none focus:ring-1 focus:ring-[#B86B45]"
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
                    <label className="block text-xs font-semibold text-stone-300 mb-1">
                      Additional Requirements / Plant Species List
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Mention specific plant names (e.g., 50 Foxtail Palms 12ft, 500 Bougainvilleas), expected delivery date, or site constraints..."
                      className="w-full text-xs px-3.5 py-2.5 bg-[#0A1F18] rounded-lg border border-emerald-900 text-white placeholder-stone-500 focus:outline-none focus:ring-1 focus:ring-[#B86B45]"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="submit"
                      className="btn-primary w-full sm:flex-1 bg-[#B86B45] hover:bg-[#9E5734] text-white py-3 border border-[#d6855b]/40"
                    >
                      <Send className="w-4 h-4" />
                      <span>Request Wholesale Quotation</span>
                    </button>
                    <a
                      href={generateWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp w-full sm:w-auto py-3 text-xs"
                    >
                      <MessageCircle className="w-4 h-4 fill-current" />
                      <span>Forward on WhatsApp</span>
                    </a>
                  </div>
                </form>
              ) : (
                <div className="py-8 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-900/60 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif-editorial text-2xl font-bold text-white">
                    Quotation Request Generated
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-200 max-w-md mx-auto leading-relaxed font-light">
                    Thank you, {name}. Our wholesale desk has registered your enquiry for <strong>{destination}</strong>. We will review our nursery stock and contact you at <span className="font-mono font-bold text-white">{phone}</span> shortly.
                  </p>

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={generateWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp text-xs py-2.5"
                    >
                      <MessageCircle className="w-4 h-4 fill-current" />
                      <span>Fast-Track on WhatsApp</span>
                    </a>

                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-xs text-stone-400 hover:text-white underline py-2"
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
