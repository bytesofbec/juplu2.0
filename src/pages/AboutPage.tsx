import React from 'react';
import { ABOUT_CONTENT, TEAM_MEMBERS, SITE_INFO, getSafeUrl } from '../data/content';
import { MarkdownContent } from '../components/MarkdownContent';
import { Sparkles, Heart, Award, Users, ShieldCheck, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

function getValueCardStyle(icon: string, idx: number) {
  const palettes = [
    { bg: 'bg-sky-50 border-sky-100', iconColor: 'text-sky-600' },
    { bg: 'bg-emerald-50 border-emerald-100', iconColor: 'text-emerald-600' },
    { bg: 'bg-amber-50 border-amber-100', iconColor: 'text-amber-600' }
  ];
  const palette = palettes[idx % palettes.length];

  switch (icon) {
    case 'Award':
      return { ...palette, Icon: Award };
    case 'Users':
      return { ...palette, Icon: Users };
    case 'Sparkles':
      return { ...palette, Icon: Sparkles };
    case 'ShieldCheck':
      return { ...palette, Icon: ShieldCheck };
    default:
      return { ...palette, Icon: Heart };
  }
}

export const AboutPage: React.FC = () => {
  const {
    badge,
    heading,
    quote,
    storyHeading,
    storyBody,
    storyImage,
    values,
    teamSection,
    ctaSection
  } = ABOUT_CONTENT;

  const ctaPrimaryLink = getSafeUrl(ctaSection.primaryButtonUrl || SITE_INFO.bulkOrderUrl);

  return (
    <div className="pt-24 pb-20 bg-juplu-mintLight min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Hero */}
        <div className="text-center max-w-3xl mx-auto mb-16 pt-8">
          {badge && (
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider text-sky-800 bg-white shadow-sm mb-3">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              {badge}
            </span>
          )}
          <h1 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">
            {heading}
          </h1>
          {quote && (
            <p className="mt-4 text-base sm:text-lg text-gray-700 leading-relaxed font-medium">
              {quote}
            </p>
          )}
        </div>

        {/* Brand Story Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-sky-100 p-8 sm:p-12 max-w-4xl mx-auto mb-20 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 border-l-4 border-juplu-cyan pl-4">
            {storyHeading}
          </h2>

          {storyImage && (
            <div className="rounded-2xl overflow-hidden border border-sky-100 shadow-sm max-h-80">
              <img
                src={storyImage}
                alt={storyHeading}
                className="w-full h-full object-cover object-center"
              />
            </div>
          )}

          <MarkdownContent
            content={storyBody}
            className="text-gray-700 leading-relaxed text-base sm:text-lg font-normal"
          />

          {/* Core Values Badges */}
          {values.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-100">
              {values.map((item, idx) => {
                const { bg, iconColor, Icon } = getValueCardStyle(item.icon, idx);
                return (
                  <div key={`${item.title}-${idx}`} className={`flex items-center gap-3 p-4 rounded-2xl border ${bg}`}>
                    <Icon className={`w-8 h-8 flex-shrink-0 ${iconColor}`} />
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">{item.title}</h4>
                      <p className="text-xs text-gray-600">{item.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Team Showcase */}
        {teamSection.visible && TEAM_MEMBERS.length > 0 && (
          <div className="mb-20">
            <div className="text-center max-w-2xl mx-auto mb-12">
              {teamSection.badge && (
                <span className="inline-block px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider text-sky-700 bg-white mb-2">
                  {teamSection.badge}
                </span>
              )}
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
                {teamSection.heading}
              </h2>
              {teamSection.subtitle && (
                <p className="mt-2 text-sm sm:text-base text-gray-600">
                  {teamSection.subtitle}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
              {TEAM_MEMBERS.map((member) => (
                <div
                  key={member.id}
                  className="bg-white rounded-2xl shadow-lg border border-sky-100 overflow-hidden text-center p-6 juplu-card flex flex-col items-center"
                >
                  <div className="w-32 h-32 rounded-full overflow-hidden bg-sky-50 border-4 border-sky-100 shadow-inner mb-4 flex items-center justify-center">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <h3 className="text-lg font-extrabold text-gray-900 tracking-tight">
                    {member.name}
                  </h3>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold text-sky-700 bg-sky-50 mt-1 mb-2 capitalize">
                    {member.role}
                  </span>
                  {member.bio && (
                    <p className="text-xs text-gray-500 leading-relaxed mt-1">
                      {member.bio}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Call to action */}
        {ctaSection.visible && (
          <div className="bg-gradient-to-r from-juplu-cyan to-sky-600 rounded-3xl p-8 sm:p-12 text-white text-center max-w-4xl mx-auto shadow-2xl space-y-4">
            <h3 className="text-2xl sm:text-3xl font-extrabold">{ctaSection.heading}</h3>
            {ctaSection.description && (
              <p className="text-sky-100 text-sm sm:text-base max-w-xl mx-auto">
                {ctaSection.description}
              </p>
            )}
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              {ctaPrimaryLink && ctaSection.primaryButtonText && (
                ctaPrimaryLink.isInternal ? (
                  <Link
                    to={ctaPrimaryLink.href}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-sky-900 font-extrabold text-sm uppercase tracking-wider shadow-lg hover:bg-gray-100 transition-all"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    {ctaSection.primaryButtonText}
                  </Link>
                ) : (
                  <a
                    href={ctaPrimaryLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-sky-900 font-extrabold text-sm uppercase tracking-wider shadow-lg hover:bg-gray-100 transition-all"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    {ctaSection.primaryButtonText}
                  </a>
                )
              )}
              {SITE_INFO.whatsappUrl && ctaSection.secondaryButtonText && (
                <a
                  href={SITE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-extrabold text-sm uppercase tracking-wider shadow-lg transition-all"
                >
                  {ctaSection.secondaryButtonText}
                </a>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
