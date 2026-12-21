import React from 'react';
import { MapPin, Phone, Mail, MessageCircle, Clock, ArrowUpRight } from 'lucide-react';
import { NURSERY_CONTACT } from '../../data/nurseryData';
import { SOCIAL_PROFILES } from '../common/SocialIcons';
import { Link } from '../../context/RouterContext';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 lg:py-24 bg-[#F2EEE4] text-[#1C241E]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Verified Contact & Nursery Address */}
          <div className="lg:col-span-5 bg-[#FAF8F4] border border-[#E3DFD4] rounded-2xl p-7 sm:p-9 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F8A2C] mb-2">
                  Visit or Reach Us
                </p>
                <h2 className="font-serif-editorial text-3xl font-semibold text-[#122B22]">
                  {NURSERY_CONTACT.businessName}
                </h2>
                <p className="text-sm text-[#515E55] mt-1">
                  {NURSERY_CONTACT.tradeName} · Kadiyam, Andhra Pradesh
                </p>
              </div>

              <div className="space-y-4 text-sm text-[#1C241E]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#D95D24] shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-[#122B22]">Nursery Address</div>
                    <p className="text-[#515E55] mt-0.5 leading-relaxed">
                      {NURSERY_CONTACT.address.line1}, {NURSERY_CONTACT.address.landmark},{' '}
                      {NURSERY_CONTACT.address.locality}, {NURSERY_CONTACT.address.district},{' '}
                      {NURSERY_CONTACT.address.state} – {NURSERY_CONTACT.address.pincode}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#D95D24] shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-[#122B22]">Phone &amp; Wholesale Desk</div>
                    <div className="mt-0.5 space-y-0.5">
                      <a
                        href={`tel:${NURSERY_CONTACT.primaryPhone}`}
                        className="block text-[#122B22] hover:text-[#D95D24] font-medium"
                      >
                        +91 86886 45451 <span className="text-xs text-[#515E55] font-normal">(Kadiyam Main)</span>
                      </a>
                      <a
                        href={NURSERY_CONTACT.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-[#122B22] hover:text-[#D95D24] font-medium pt-0.5"
                      >
                        {NURSERY_CONTACT.whatsappPhone}{' '}
                        <span className="text-xs text-[#4F8A2C] font-semibold">
                          (WhatsApp Orders &amp; BOQ)
                        </span>
                      </a>
                      <a
                        href={`tel:${NURSERY_CONTACT.visakhapatnamRawPhone}`}
                        className="block text-[#122B22] hover:text-[#D95D24] font-medium pt-0.5"
                      >
                        {NURSERY_CONTACT.visakhapatnamPhone}{' '}
                        <span className="text-xs text-[#4F8A2C] font-semibold">
                          (Visakhapatnam / Vizag &amp; Srikakulam Region)
                        </span>
                      </a>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2 text-xs">
                      <Link
                        href="/wholesale-plants-india/andhra-pradesh/visakhapatnam/"
                        className="text-[#122B22] underline hover:text-[#D95D24]"
                      >
                        Vizag Supply →
                      </Link>
                      <Link
                        href="/wholesale-plants-india/andhra-pradesh/srikakulam/"
                        className="text-[#122B22] underline hover:text-[#D95D24]"
                      >
                        Srikakulam Supply →
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#D95D24] shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-[#122B22]">Email</div>
                    <div className="space-y-0.5">
                      {NURSERY_CONTACT.emails.map((emailAddr) => (
                        <a
                          key={emailAddr}
                          href={`mailto:${emailAddr}`}
                          className="block text-[#515E55] hover:text-[#D95D24] break-all"
                        >
                          {emailAddr}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#D95D24] shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-[#122B22]">Visiting Hours</div>
                    <p className="text-[#515E55]">{NURSERY_CONTACT.operatingHours}</p>
                  </div>
                </div>

                <div className="pt-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#515E55] mb-2">
                    Social Channels
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {SOCIAL_PROFILES.map((item) => (
                      <a
                        key={item.id}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.ariaLabel}
                        title={item.name}
                        className={`w-9 h-9 rounded-lg text-white flex items-center justify-center shadow-xs transition-transform duration-150 hover:-translate-y-0.5 ${item.boxClass}`}
                      >
                        <item.Icon className="w-4 h-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E3DFD4] flex flex-wrap gap-3">
              <a
                href={NURSERY_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp flex-1"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`tel:${NURSERY_CONTACT.primaryPhone}`}
                className="btn-secondary flex-1"
              >
                <Phone className="w-4 h-4" />
                <span>Call Nursery</span>
              </a>
              <Link
                href="/contact/"
                className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#122B22] hover:text-[#D95D24] pt-2"
              >
                <span>Open Full Enquiry Form &amp; Logistics Details</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right: Interactive Embedded Nursery Map */}
          <div className="lg:col-span-7 bg-[#FAF8F4] border border-[#E3DFD4] rounded-2xl overflow-hidden min-h-[360px] flex flex-col">
            <iframe
              title="Gopala Krishna Nursery Location Map — Kadiyam, Andhra Pradesh"
              src="https://maps.google.com/maps?q=16.9158,81.8315&z=14&output=embed"
              className="w-full flex-1 min-h-[360px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
