import React from 'react';
import { CONTACT_PAGE_CONTENT, SITE_INFO } from '../data/content';
import { ContactForm } from '../components/ContactForm';
import { Phone, Mail, MessageSquare, Clock, ShoppingCart, MapPin } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const {
    badge,
    heading,
    subtitle,
    infoHeading,
    infoDescription,
    whatsappSublabel,
    emailSublabel,
    bulkOrderTitle,
    bulkOrderSublabel,
    workingHoursLabel,
    formHeading,
    formSubtitle
  } = CONTACT_PAGE_CONTENT;

  return (
    <div className="pt-24 pb-20 bg-juplu-mintLight min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 pt-8">
          {badge && (
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider text-sky-800 bg-white shadow-sm mb-3">
              <MessageSquare className="w-3.5 h-3.5 text-juplu-cyan" />
              {badge}
            </span>
          )}
          <h1 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">
            {heading}
          </h1>
          {subtitle && (
            <p className="mt-4 text-base sm:text-lg text-gray-700 leading-relaxed font-medium">
              {subtitle}
            </p>
          )}
        </div>

        {/* Contact Grid: Details + Netlify Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 max-w-6xl mx-auto mb-16">
          
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-sky-100 space-y-6">
              <h2 className="text-2xl font-extrabold text-gray-900 border-l-4 border-juplu-cyan pl-3">
                {infoHeading}
              </h2>
              {infoDescription && (
                <p className="text-sm text-gray-600 leading-relaxed">
                  {infoDescription}
                </p>
              )}

              <div className="space-y-4 pt-2">
                {/* WhatsApp */}
                {SITE_INFO.whatsappUrl && (
                  <a
                    href={SITE_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 p-4 rounded-2xl bg-emerald-50 hover:bg-emerald-100/70 border border-emerald-100 transition-colors group"
                  >
                    <div className="p-3 bg-emerald-600 text-white rounded-xl shadow group-hover:scale-105 transition-transform">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800">WhatsApp</h3>
                      <p className="text-base font-extrabold text-gray-900">{SITE_INFO.phoneFormatted}</p>
                      {whatsappSublabel && (
                        <span className="text-xs text-emerald-700 font-semibold">{whatsappSublabel}</span>
                      )}
                    </div>
                  </a>
                )}

                {/* Email */}
                {SITE_INFO.email && (
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-sky-50 hover:bg-sky-100/70 border border-sky-100 transition-colors group"
                  >
                    <div className="p-3 bg-sky-600 text-white rounded-xl shadow group-hover:scale-105 transition-transform">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-sky-800">Email Address</h3>
                      <p className="text-base font-extrabold text-gray-900 break-all">{SITE_INFO.email}</p>
                      {emailSublabel && (
                        <span className="text-xs text-sky-700 font-semibold">{emailSublabel}</span>
                      )}
                    </div>
                  </a>
                )}

                {/* Bulk Order */}
                {SITE_INFO.bulkOrderUrl && (
                  <a
                    href={SITE_INFO.bulkOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 p-4 rounded-2xl bg-amber-50 hover:bg-amber-100/70 border border-amber-100 transition-colors group"
                  >
                    <div className="p-3 bg-amber-600 text-white rounded-xl shadow group-hover:scale-105 transition-transform">
                      <ShoppingCart className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800">Bulk Orders</h3>
                      <p className="text-base font-extrabold text-gray-900">{bulkOrderTitle}</p>
                      {bulkOrderSublabel && (
                        <span className="text-xs text-amber-700 font-semibold">{bulkOrderSublabel}</span>
                      )}
                    </div>
                  </a>
                )}

                {/* Optional Business Address */}
                {SITE_INFO.address && (
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100">
                    <div className="p-3 bg-juplu-cyan text-white rounded-xl shadow">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-gray-600">Business Address</h3>
                      <p className="text-sm font-bold text-gray-900">{SITE_INFO.address}</p>
                    </div>
                  </div>
                )}

                {/* Hours */}
                {SITE_INFO.workingHours && (
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100">
                    <div className="p-3 bg-gray-700 text-white rounded-xl shadow">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-gray-600">{workingHoursLabel}</h3>
                      <p className="text-sm font-bold text-gray-900">{SITE_INFO.workingHours}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Netlify Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm
              title={formHeading}
              subtitle={formSubtitle}
            />
          </div>

        </div>

      </div>
    </div>
  );
};
