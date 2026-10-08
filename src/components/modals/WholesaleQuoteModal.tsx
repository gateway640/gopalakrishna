import React, { useState, useEffect } from 'react';
import { FEATURED_PLANTS, PAN_INDIA_STATES, NURSERY_CONTACT } from '../../data/nurseryData';
import { X, ShoppingBag, Send, MessageCircle, CheckCircle2, Building, MapPin, Plus, Trash2 } from 'lucide-react';

interface WholesaleQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedPlantId?: string;
  preselectedServiceName?: string;
}

interface QuoteItem {
  plantName: string;
  quantity: string;
  size: string;
}

export const WholesaleQuoteModal: React.FC<WholesaleQuoteModalProps> = ({
  isOpen,
  onClose,
  preselectedPlantId,
  preselectedServiceName,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [projectLocation, setProjectLocation] = useState('');
  const [destinationState, setDestinationState] = useState('Telangana & Andhra Pradesh');
  const [projectType, setProjectType] = useState('Commercial / Resort Landscape');
  const [notes, setNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [items, setItems] = useState<QuoteItem[]>([
    { plantName: 'Foxtail Palm (Wodyetia Bifurcata)', quantity: '50', size: 'Field Root-Ball (8-12 ft)' },
  ]);

  useEffect(() => {
    if (preselectedPlantId) {
      const plant = FEATURED_PLANTS.find((p) => p.id === preselectedPlantId);
      if (plant) {
        setItems([
          {
            plantName: plant.name,
            quantity: '25',
            size: plant.containerSizes[0] || 'Standard Nursery Container',
          },
        ]);
      }
    } else if (preselectedServiceName) {
      setNotes(`Interested in service: ${preselectedServiceName}`);
    }
  }, [preselectedPlantId, preselectedServiceName]);

  if (!isOpen) return null;

  const handleAddItem = () => {
    setItems([...items, { plantName: '', quantity: '10', size: 'Standard Nursery Pot' }]);
  };

  const handleRemoveItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleItemChange = (index: number, field: keyof QuoteItem, value: string) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const generateWhatsAppMessage = () => {
    const itemsList = items
      .filter((i) => i.plantName.trim() !== '')
      .map((i) => `• ${i.plantName} (Qty: ${i.quantity}, Size: ${i.size})`)
      .join('%0A');

    const msg = `*WHOLESALE QUOTE INQUIRY - SRI GOPALA KRISHNA NURSERY*%0A%0A*Name:* ${fullName || 'Client'}%0A*Phone:* ${phone}%0A*State:* ${destinationState}%0A*Project Type:* ${projectType}%0A*Location:* ${projectLocation}%0A%0A*Requested Plants / Varieties:*%0A${itemsList || 'Custom plant list'}%0A%0A*Additional Notes:* ${notes || 'None'}`;

    return `https://wa.me/919866594908?text=${msg}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-[#FAF8F5] w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border border-stone-300 relative my-8">
        {/* Header */}
        <div className="bg-[#163828] text-white p-6 sm:p-8 flex items-center justify-between relative">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C49746] mb-1">
              <ShoppingBag className="w-4 h-4" />
              <span>WHOLESALE & PROJECT PROCUREMENT</span>
            </div>
            <h3 className="font-serif-editorial text-2xl font-bold text-white">
              Request Plant Quotation
            </h3>
            <p className="text-xs text-stone-300 mt-1 font-light">
              Direct farm-gate rates & Pan-India freight dispatch estimates from Kadiyam.
            </p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            {/* Plant Items Selector */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#163828]">
                  Plant Varieties & Quantities:
                </label>
                <button
                  type="button"
                  onClick={handleAddItem}
                  className="text-xs font-semibold text-[#1d5337] hover:text-[#163828] flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Variety</span>
                </button>
              </div>

              <div className="space-y-2.5">
                {items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-wrap sm:flex-nowrap items-center gap-2 p-3 bg-white rounded-xl border border-stone-200"
                  >
                    <input
                      type="text"
                      placeholder="Plant / Tree Name (e.g. Royal Palm, Tabebuia)"
                      value={item.plantName}
                      onChange={(e) => handleItemChange(idx, 'plantName', e.target.value)}
                      required
                      className="flex-1 min-w-[160px] text-xs px-3 py-2 bg-stone-50 rounded-lg border border-stone-200 focus:outline-none focus:ring-1 focus:ring-[#163828]"
                    />
                    <input
                      type="text"
                      placeholder="Qty (e.g. 50)"
                      value={item.quantity}
                      onChange={(e) => handleItemChange(idx, 'quantity', e.target.value)}
                      required
                      className="w-24 text-xs px-3 py-2 bg-stone-50 rounded-lg border border-stone-200 focus:outline-none focus:ring-1 focus:ring-[#163828]"
                    />
                    <select
                      value={item.size}
                      onChange={(e) => handleItemChange(idx, 'size', e.target.value)}
                      className="text-xs px-3 py-2 bg-stone-50 rounded-lg border border-stone-200 focus:outline-none focus:ring-1 focus:ring-[#163828]"
                    >
                      <option value="Polybag (Standard)">Polybag (Standard)</option>
                      <option value="8-12 Inch Container">8-12 Inch Container</option>
                      <option value="Mature Field Root-Ball (6-12 ft)">Field Root-Ball (6-12 ft)</option>
                      <option value="Crane-Ready Palm (15-25 ft)">Crane-Ready Palm (15-25 ft)</option>
                    </select>
                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(idx)}
                        className="p-2 text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Project Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Destination State / Territory:
                </label>
                <select
                  value={destinationState}
                  onChange={(e) => setDestinationState(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 bg-white rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#163828]"
                >
                  {PAN_INDIA_STATES.map((s) => (
                    <option key={s.state} value={s.state}>
                      {s.state} ({s.zone})
                    </option>
                  ))}
                  <option value="Other Indian State / UT">Other State / Territory</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Project Category:
                </label>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 bg-white rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#163828]"
                >
                  <option value="Commercial / Resort Landscape">Resort & Hospitality Landscape</option>
                  <option value="Residential Villa / Gated Community">Residential Villa / Gated Community</option>
                  <option value="Farmhouse Orchard & Agro-Forestry">Farmhouse Orchard & Agro-Forestry</option>
                  <option value="Avenue & Highway Green Belt">Avenue & Highway Green Belt</option>
                  <option value="Retail Plant Nursery Supply">Retail Plant Nursery Reseller</option>
                </select>
              </div>
            </div>

            {/* Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Your Full Name:
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ramesh Reddy"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  className="w-full text-xs px-3.5 py-2.5 bg-white rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#163828]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Phone / WhatsApp Number:
                </label>
                <input
                  type="tel"
                  placeholder="e.g. +91 9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full text-xs px-3.5 py-2.5 bg-white rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#163828]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Project Site City / Town:
                </label>
                <input
                  type="text"
                  placeholder="e.g. Hyderabad / Bangalore"
                  value={projectLocation}
                  onChange={(e) => setProjectLocation(e.target.value)}
                  required
                  className="w-full text-xs px-3.5 py-2.5 bg-white rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#163828]"
                />
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Additional Specifications / Delivery Deadlines:
              </label>
              <textarea
                rows={2}
                placeholder="Mention specific height, quantity flexibility, or crane accessibility at your project site..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full text-xs px-3.5 py-2 bg-white rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#163828]"
              />
            </div>

            {/* Submission Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <button
                type="submit"
                className="w-full sm:flex-1 py-3.5 px-4 text-xs font-semibold text-white bg-[#163828] hover:bg-[#1d5337] rounded-xl transition-all shadow flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Quote Request</span>
              </button>

              <a
                href={generateWhatsAppMessage()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto py-3.5 px-6 text-xs font-semibold text-emerald-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl transition-all shadow flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Send via WhatsApp</span>
              </a>
            </div>
          </form>
        ) : (
          /* Confirmation State */
          <div className="p-8 sm:p-12 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#1d5337] flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h4 className="font-serif-editorial text-2xl font-bold text-[#163828]">
              Quote Request Generated!
            </h4>
            <p className="text-xs sm:text-sm text-stone-600 mt-2 max-w-md">
              Thank you, {fullName || 'Valued Partner'}. Our Kadiyam wholesale desk has logged your requirement for {destinationState}. We will contact you at <span className="font-mono font-bold text-[#163828]">{phone}</span> within 2–4 business hours with an itemized rate estimate.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center gap-3">
              <a
                href={generateWhatsAppMessage()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 text-xs font-semibold text-emerald-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl transition-all flex items-center gap-2 shadow"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Fast-Track on WhatsApp</span>
              </a>

              <button
                onClick={onClose}
                className="px-6 py-3 text-xs font-semibold text-stone-700 bg-stone-200 hover:bg-stone-300 rounded-xl transition-all"
              >
                Close Window
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
