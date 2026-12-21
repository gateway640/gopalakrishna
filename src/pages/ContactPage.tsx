import React, { useState } from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { NURSERY_CONTACT } from '../data/nurseryData';
import { SOCIAL_PROFILES } from '../components/common/SocialIcons';
import { Phone, Mail, MapPin, Clock, MessageCircle, Navigation, Plane, Train, Send, CheckCircle2 } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const schema = {
    '@type': 'LocalBusiness',
    name: NURSERY_CONTACT.businessName,
    alternateName: [NURSERY_CONTACT.tradeName, 'Gopalakrishna Nursery'],
    telephone: [
      NURSERY_CONTACT.primaryPhone,
      NURSERY_CONTACT.whatsappRawPhone,
      NURSERY_CONTACT.visakhapatnamRawPhone,
    ],
    email: NURSERY_CONTACT.emails,
    sameAs: SOCIAL_PROFILES.map((s) => s.href),
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${NURSERY_CONTACT.address.line1}, ${NURSERY_CONTACT.address.landmark}`,
      addressLocality: NURSERY_CONTACT.address.locality,
      addressRegion: NURSERY_CONTACT.address.state,
      postalCode: NURSERY_CONTACT.address.pincode,
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: NURSERY_CONTACT.coordinates.lat,
      longitude: NURSERY_CONTACT.coordinates.lng,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '07:00',
        closes: '19:00',
      },
    ],
    url: 'https://www.wholesaleplantsindia.com/contact/',
  };

  return (
    <div className="bg-[#FAF8F5]">
      <SeoHead
        title="Contact Gopala Krishna Nursery | Kadiyam, Vizag & Srikakulam Desk"
        description="Contact Gopala Krishna Nursery (Kadiyam Plants Nursery) for garden and wholesale plant orders. Call Kadiyam HQ +91 86886 45451, WhatsApp +91 98665 94908, or Visakhapatnam (Vizag) & Srikakulam Desk +91 70136 81229."
        keywords="Contact Gopala Krishna Nursery, Kadiyam Nursery phone number, Visakhapatnam nursery contact, Srikakulam nursery contact, Kadiyam Plants Nursery address"
        canonicalPath="/contact/"
        pageType="ContactPage"
        breadcrumbs={[{ label: 'Contact Us' }]}
        jsonLd={schema}
      />

      <Breadcrumbs items={[{ label: 'Contact Us' }]} />

      {/* Hero Header */}
      <section className="py-14 lg:py-20 bg-[#06140F] text-white text-center">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#B86B45] text-xs font-semibold uppercase tracking-wider mb-4 border border-white/10">
            <MapPin className="w-3.5 h-3.5" />
            <span>KADIYAM, EAST GODAVARI, AP</span>
          </div>
          <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-[#F7F5EE] leading-tight text-balance">
            Contact Gopala Krishna Nursery
          </h1>
          <p className="mt-4 text-base sm:text-lg text-stone-200 font-light leading-relaxed text-balance">
            Reach our wholesale desk for plant availability, bulk quotations, delivery schedules, and nursery visit appointments.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Contact Cards */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-7 bg-[#FAF8F5] rounded-2xl border border-[#E1E5DC] space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#06140F] flex items-center justify-center text-white">
                    <MapPin className="w-5 h-5 text-[#B86B45]" />
                  </div>
                  <div>
                    <h2 className="font-serif-editorial text-xl font-bold text-[#081B15]">
                      {NURSERY_CONTACT.businessName}
                    </h2>
                    <div className="text-xs text-[#1E4E3B] font-medium">({NURSERY_CONTACT.tradeName})</div>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#60685F] leading-relaxed">
                  {NURSERY_CONTACT.address.line1}, {NURSERY_CONTACT.address.landmark},<br />
                  {NURSERY_CONTACT.address.locality}, {NURSERY_CONTACT.address.district},<br />
                  {NURSERY_CONTACT.address.state} – {NURSERY_CONTACT.address.pincode}, {NURSERY_CONTACT.address.country}
                </p>

                <div className="pt-3 border-t border-[#E1E5DC] flex items-center gap-2 text-xs text-[#60685F]">
                  <Clock className="w-4 h-4 text-[#1E4E3B]" />
                  <span>{NURSERY_CONTACT.operatingHours}</span>
                </div>
              </div>

              {/* Phones & WhatsApp */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 bg-[#FAF8F5] rounded-xl border border-[#E1E5DC] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#081B15] mb-1">
                      <Phone className="w-4 h-4 text-[#B86B45]" />
                      <span>Direct Calls</span>
                    </div>
                    <div className="font-mono text-xs font-bold text-[#081B15] mt-2 space-y-1.5">
                      <div>
                        <a href="tel:+918688645451" className="hover:underline">+91 86886 45451</a>
                        <span className="block font-sans text-[10px] font-normal text-[#60685F]">Kadiyam HQ Desk</span>
                      </div>
                      <div className="pt-1 border-t border-[#E1E5DC]">
                        <a href={`tel:${NURSERY_CONTACT.visakhapatnamRawPhone}`} className="text-[#1E4E3B] hover:underline">
                          {NURSERY_CONTACT.visakhapatnamPhone}
                        </a>
                        <span className="block font-sans text-[10px] font-semibold text-[#B86B45]">Visakhapatnam (Vizag) &amp; Srikakulam</span>
                      </div>
                    </div>
                  </div>
                  <a href="tel:+918688645451" className="mt-4 btn-primary text-xs py-2 w-full">
                    Call Nursery
                  </a>
                </div>

                <div className="p-5 bg-[#FAF8F5] rounded-xl border border-[#E1E5DC] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#081B15] mb-1">
                      <MessageCircle className="w-4 h-4 text-emerald-500" />
                      <span>WhatsApp BOQ</span>
                    </div>
                    <div className="font-mono text-xs font-bold text-[#081B15] mt-2">
                      <a
                        href={NURSERY_CONTACT.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {NURSERY_CONTACT.whatsappPhone}
                      </a>
                    </div>
                    <p className="text-xs text-[#60685F] mt-1 font-light">
                      Send your species list or photos for immediate review.
                    </p>
                  </div>
                  <a
                    href={NURSERY_CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 btn-whatsapp text-xs py-2 w-full"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="p-5 bg-[#FAF8F5] rounded-xl border border-[#E1E5DC] flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#E2ECE5] flex items-center justify-center text-[#081B15]">
                    <Mail className="w-4 h-4 text-[#1E4E3B]" />
                  </div>
                  <div>
                    <div className="text-[11px] text-[#60685F] font-medium">Official Inquiry Emails</div>
                    <div className="space-y-0.5">
                      {NURSERY_CONTACT.emails.map((emailAddr) => (
                        <a
                          key={emailAddr}
                          href={`mailto:${emailAddr}`}
                          className="block text-xs font-semibold text-[#081B15] hover:underline break-all"
                        >
                          {emailAddr}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
                <a href={`mailto:${NURSERY_CONTACT.email}`} className="btn-secondary text-xs py-1.5 px-3 shrink-0">
                  Email Us
                </a>
              </div>

              {/* Social Profiles */}
              <div className="p-5 bg-[#FAF8F5] rounded-xl border border-[#E1E5DC] space-y-3">
                <div className="text-[11px] text-[#60685F] font-semibold uppercase tracking-wider">
                  Connect on Social Media
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {SOCIAL_PROFILES.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.ariaLabel}
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-white shadow-xs transition-transform duration-150 hover:-translate-y-0.5 ${item.boxClass}`}
                    >
                      <item.Icon className="w-3.5 h-3.5" />
                      <span>{item.name}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Transit Distance Info */}
              <div className="p-5 bg-[#E2ECE5]/30 rounded-xl border border-[#E2ECE5] text-xs text-[#242923] space-y-2">
                <div className="font-bold text-[#081B15] uppercase tracking-wider text-[11px] mb-1">
                  Visitor Transport Connectivity:
                </div>
                <div className="flex items-center gap-2">
                  <Plane className="w-3.5 h-3.5 text-[#1E4E3B]" />
                  <span>{NURSERY_CONTACT.logistics.nearestAirport}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Train className="w-3.5 h-3.5 text-[#1E4E3B]" />
                  <span>{NURSERY_CONTACT.logistics.nearestRailway}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Navigation className="w-3.5 h-3.5 text-[#1E4E3B]" />
                  <span>{NURSERY_CONTACT.logistics.highwayAccess}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Inquiry Form & Google Map */}
            <div className="lg:col-span-7 space-y-8">
              {/* Form */}
              <div className="bg-[#FAF8F5] p-7 rounded-2xl border border-[#E1E5DC]">
                <h2 className="font-serif-editorial text-xl font-bold text-[#081B15] mb-1">
                  Send a Message to the Nursery
                </h2>
                <p className="text-xs text-[#60685F] mb-6">
                  Fill in your details and requirement. We respond to all commercial enquiries within 2–4 hours.
                </p>

                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#242923] mb-1">Your Full Name *</label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Ramesh Reddy"
                          className="w-full text-xs px-3.5 py-2.5 bg-white rounded-lg border border-[#E1E5DC] focus:outline-none focus:ring-1 focus:ring-[#081B15]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#242923] mb-1">Phone / WhatsApp Number *</label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. +91 9876543210"
                          className="w-full text-xs px-3.5 py-2.5 bg-white rounded-lg border border-[#E1E5DC] focus:outline-none focus:ring-1 focus:ring-[#081B15]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#242923] mb-1">Email (Optional)</label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="e.g. contact@domain.com"
                          className="w-full text-xs px-3.5 py-2.5 bg-white rounded-lg border border-[#E1E5DC] focus:outline-none focus:ring-1 focus:ring-[#081B15]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#242923] mb-1">Your City / Project Location</label>
                        <input
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="e.g. Hyderabad / Bengaluru"
                          className="w-full text-xs px-3.5 py-2.5 bg-white rounded-lg border border-[#E1E5DC] focus:outline-none focus:ring-1 focus:ring-[#081B15]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#242923] mb-1">Message / Plant Inquiry</label>
                      <textarea
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Mention plant varieties, quantities, or project details..."
                        className="w-full text-xs px-3.5 py-2.5 bg-white rounded-lg border border-[#E1E5DC] focus:outline-none focus:ring-1 focus:ring-[#081B15]"
                      />
                    </div>

                    <button type="submit" className="btn-primary w-full bg-[#06140F] text-white py-3 text-xs">
                      <Send className="w-4 h-4" />
                      <span>Send Direct Enquiry</span>
                    </button>
                  </form>
                ) : (
                  <div className="py-6 text-center space-y-2">
                    <CheckCircle2 className="w-10 h-10 text-[#1E4E3B] mx-auto" />
                    <h3 className="font-serif-editorial text-lg font-bold text-[#081B15]">
                      Thank you for contacting us, {name}!
                    </h3>
                    <p className="text-xs text-[#60685F] max-w-sm mx-auto">
                      Our nursery staff will review your message and contact you at {phone} shortly.
                    </p>
                  </div>
                )}
              </div>

              {/* Google Maps Embed Frame */}
              <div className="rounded-2xl overflow-hidden border border-[#E1E5DC] shadow-sm min-h-[300px] bg-stone-100">
                <iframe
                  title="Gopala Krishna Nursery Location in Kadiyam"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3816.208170275811!2d81.82931131481977!3d16.915800088365287!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a379fc047029671%3A0x6b63c7886a147b2c!2sKadiyam%2C%20Andhra%20Pradesh%20533126!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                  width="100%"
                  height="320"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
