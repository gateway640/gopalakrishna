import React from 'react';
import { NURSERY_CONTACT } from '../../data/nurseryData';
import { MapPin, Phone, Mail, Clock, MessageCircle, Navigation, Plane, Train } from 'lucide-react';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#FAF8F5] text-[#1A2421]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1d5337] mb-3">
            <MapPin className="w-4 h-4 text-[#C49746]" />
            <span>NURSERY LOCATION & DIRECT CONTACT</span>
          </div>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#163828]">
            Visit Our Nursery in Kadiyam
          </h2>
          <p className="mt-3 text-sm sm:text-base text-stone-600 font-light leading-relaxed">
            We welcome plant enthusiasts, landscape architects, builders, and bulk buyers 7 days a week.
          </p>
        </div>

        {/* 2-Column Contact & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-6 space-y-6">
            {/* Primary Address Card */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#163828] text-[#C49746] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif-editorial text-xl font-bold text-[#163828]">
                    {NURSERY_CONTACT.businessName}
                  </h3>
                  <div className="text-xs font-medium text-emerald-800 uppercase tracking-wider mt-0.5">
                    ({NURSERY_CONTACT.tradeName})
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
                    {NURSERY_CONTACT.address.line1}, {NURSERY_CONTACT.address.landmark},<br />
                    {NURSERY_CONTACT.address.locality}, {NURSERY_CONTACT.address.district},<br />
                    {NURSERY_CONTACT.address.state} – {NURSERY_CONTACT.address.pincode}, {NURSERY_CONTACT.address.country}
                  </p>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="mt-6 pt-4 border-t border-stone-100 flex items-center gap-3 text-xs text-stone-600">
                <Clock className="w-4 h-4 text-[#1d5337] shrink-0" />
                <span>{NURSERY_CONTACT.operatingHours}</span>
              </div>
            </div>

            {/* Direct Telephones & WhatsApp */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 mb-2">
                    <Phone className="w-4 h-4 text-[#C49746]" />
                    <span>Direct Call Helpline</span>
                  </div>
                  <div className="space-y-1 font-mono text-xs sm:text-sm text-[#163828] font-bold">
                    <div>
                      <a href="tel:+919866594908" className="hover:text-emerald-700 transition-colors">
                        +91 9866594908
                      </a>
                    </div>
                    <div>
                      <a href="tel:+918688645451" className="hover:text-emerald-700 transition-colors">
                        +91 8688645451
                      </a>
                    </div>
                  </div>
                </div>

                <a
                  href="tel:+919866594908"
                  className="mt-4 w-full py-2 text-center text-xs font-semibold text-white bg-[#163828] hover:bg-[#1d5337] rounded-lg transition-colors"
                >
                  Call Now
                </a>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 mb-2">
                    <MessageCircle className="w-4 h-4 text-emerald-500" />
                    <span>Instant WhatsApp</span>
                  </div>
                  <p className="text-xs text-stone-600 font-light leading-relaxed">
                    Send your plant BOQ list, photos or wholesale quote inquiries directly.
                  </p>
                </div>

                <a
                  href={NURSERY_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 w-full py-2 text-center text-xs font-semibold text-emerald-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-current" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Email Card */}
            <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-50 text-[#1d5337]">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] text-stone-500 font-medium">Official Inquiry Email</div>
                  <a
                    href={`mailto:${NURSERY_CONTACT.email}`}
                    className="text-xs sm:text-sm font-semibold text-[#163828] hover:text-[#1d5337] transition-colors"
                  >
                    {NURSERY_CONTACT.email}
                  </a>
                </div>
              </div>
              <a
                href={`mailto:${NURSERY_CONTACT.email}`}
                className="px-4 py-2 text-xs font-semibold text-[#163828] bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors shrink-0"
              >
                Send Email
              </a>
            </div>

            {/* Proximity Details */}
            <div className="bg-[#163828]/5 rounded-2xl p-5 border border-[#163828]/10 text-xs text-stone-700 space-y-2">
              <div className="font-semibold text-[#163828] uppercase tracking-wider text-[11px] mb-1">
                Travel & Logistics Access:
              </div>
              <div className="flex items-center gap-2">
                <Plane className="w-3.5 h-3.5 text-[#1d5337]" />
                <span>{NURSERY_CONTACT.logistics.nearestAirport}</span>
              </div>
              <div className="flex items-center gap-2">
                <Train className="w-3.5 h-3.5 text-[#1d5337]" />
                <span>{NURSERY_CONTACT.logistics.nearestRailway}</span>
              </div>
              <div className="flex items-center gap-2">
                <Navigation className="w-3.5 h-3.5 text-[#1d5337]" />
                <span>{NURSERY_CONTACT.logistics.highwayAccess}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Google Maps & Directions */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm flex-1 flex flex-col min-h-[420px]">
              {/* Map Embed Frame */}
              <div className="relative w-full flex-1 min-h-[340px] bg-stone-100">
                <iframe
                  title="Sri Gopala Krishna Nursery Location in Kadiyam"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3816.208170275811!2d81.82931131481977!3d16.915800088365287!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a379fc047029671%3A0x6b63c7886a147b2c!2sKadiyam%2C%20Andhra%20Pradesh%20533126!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '340px' }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Map Action Bar */}
              <div className="p-6 bg-white border-t border-stone-100 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-semibold text-[#163828]">
                    Sri Gopala Krishna Nursery
                  </h4>
                  <p className="text-xs text-stone-500">257/7, Veeravaram Road, Kadiyam, AP – 533126</p>
                </div>

                <a
                  href="https://maps.google.com/?q=Sri+Gopala+Krishna+Nursery+Kadiyam+Andhra+Pradesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#163828] hover:bg-[#1d5337] rounded-lg transition-colors shadow-sm"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#C49746]" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
