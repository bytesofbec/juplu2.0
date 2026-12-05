import React from 'react';
import { Link } from 'react-router-dom';
import { Megaphone, ArrowRight } from 'lucide-react';
import { HOMEPAGE_CONTENT, isWithinSchedule, getSafeUrl } from '../data/content';

export const PromoBanner: React.FC = () => {
  const { enabled, badge, text, buttonText, buttonUrl, startDate, endDate } =
    HOMEPAGE_CONTENT.promoBanner;

  if (!isWithinSchedule(enabled, startDate, endDate) || !text) {
    return null;
  }

  const safeLink = getSafeUrl(buttonUrl);

  return (
    <section
      className="bg-gradient-to-r from-juplu-cyan to-sky-600 text-white py-3.5 px-4 shadow-sm"
      id="promo-banner"
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 text-center sm:text-left">
        <div className="flex flex-wrap items-center justify-center gap-2.5 text-sm font-bold">
          {badge && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white text-sky-900 text-xs font-black uppercase tracking-wider shadow-sm">
              <Megaphone className="w-3.5 h-3.5 text-juplu-cyan" />
              {badge}
            </span>
          )}
          <span>{text}</span>
        </div>

        {safeLink && buttonText && (
          safeLink.isInternal ? (
            <Link
              to={safeLink.href}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-juplu-dark hover:bg-black text-white font-extrabold text-xs uppercase tracking-wider shadow transition-colors flex-shrink-0"
            >
              <span>{buttonText}</span>
              <ArrowRight className="w-3.5 h-3.5 text-juplu-cyan" />
            </Link>
          ) : (
            <a
              href={safeLink.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-juplu-dark hover:bg-black text-white font-extrabold text-xs uppercase tracking-wider shadow transition-colors flex-shrink-0"
            >
              <span>{buttonText}</span>
              <ArrowRight className="w-3.5 h-3.5 text-juplu-cyan" />
            </a>
          )
        )}
      </div>
    </section>
  );
};
