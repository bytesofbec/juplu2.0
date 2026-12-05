import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, ExternalLink, Megaphone, Sparkles, Tag, Newspaper } from 'lucide-react';
import { getPublishedUpdates, HOMEPAGE_CONTENT } from '../data/content';
import { WebsiteUpdate } from '../types';

function formatUpdateDate(dateStr: string): string {
  if (!dateStr) return '';
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) {
    return dateStr;
  }
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

function getSafeUrl(url?: string): { href: string; isInternal: boolean } | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return { href: trimmed, isInternal: true };
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return { href: parsed.href, isInternal: false };
    }
  } catch {
    return null;
  }

  return null;
}

function getCategoryStyle(category: string): { badgeClass: string; Icon: React.FC<{ className?: string }> } {
  switch (category) {
    case 'New Product':
      return {
        badgeClass: 'bg-sky-100 text-sky-800 border-sky-200',
        Icon: Sparkles
      };
    case 'Offers':
      return {
        badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
        Icon: Tag
      };
    case 'Announcement':
      return {
        badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
        Icon: Megaphone
      };
    default:
      return {
        badgeClass: 'bg-gray-100 text-gray-800 border-gray-200',
        Icon: Newspaper
      };
  }
}

const UpdateCard: React.FC<{ update: WebsiteUpdate }> = ({ update }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const safeLink = getSafeUrl(update.buttonUrl);
  const buttonLabel = update.buttonText?.trim() || 'Learn More';
  const formattedDate = formatUpdateDate(update.date);
  const { badgeClass, Icon } = getCategoryStyle(update.category);
  const showImage = Boolean(update.image) && !imageFailed;

  return (
    <article className="bg-white rounded-2xl shadow-md border border-sky-100 overflow-hidden flex flex-col h-full transition-shadow duration-200 hover:shadow-lg">
      {showImage ? (
        <div className="w-full aspect-[16/10] bg-sky-50 overflow-hidden border-b border-sky-100">
          <img
            src={update.image}
            alt={update.title}
            onError={() => setImageFailed(true)}
            className="w-full h-full object-cover object-center"
            loading="lazy"
          />
        </div>
      ) : (
        <div className="w-full h-24 bg-gradient-to-r from-juplu-cyanLight/35 via-juplu-mintLight to-sky-50 border-b border-sky-100 flex items-center justify-center">
          <div className="w-11 h-11 rounded-xl bg-white/90 shadow-sm border border-sky-100 flex items-center justify-center text-juplu-cyan">
            <Icon className="w-5 h-5" />
          </div>
        </div>
      )}

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold border ${badgeClass}`}
            >
              <Icon className="w-3 h-3" />
              {update.category}
            </span>

            {formattedDate && (
              <time
                dateTime={update.date}
                className="inline-flex items-center gap-1 text-xs font-semibold text-gray-500"
              >
                <Calendar className="w-3.5 h-3.5 text-juplu-cyan" />
                {formattedDate}
              </time>
            )}
          </div>

          <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 leading-snug">
            {update.title}
          </h3>

          {update.description && (
            <p className="text-sm text-gray-600 leading-relaxed">
              {update.description}
            </p>
          )}
        </div>

        {safeLink && (
          <div className="pt-2">
            {safeLink.isInternal ? (
              <Link
                to={safeLink.href}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-juplu-cyan hover:bg-sky-600 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-juplu-cyan focus:ring-offset-2"
              >
                <span>{buttonLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ) : (
              <a
                href={safeLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-juplu-cyan hover:bg-sky-600 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-juplu-cyan focus:ring-offset-2"
              >
                <span>{buttonLabel}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

export const UpdatesSection: React.FC = () => {
  const { visible, badge, heading, subtitle } = HOMEPAGE_CONTENT.updatesSection;
  const updates = getPublishedUpdates(3);

  if (!visible || updates.length === 0) {
    return null;
  }

  const gridClass =
    updates.length === 1
      ? 'grid grid-cols-1 max-w-md mx-auto gap-6'
      : updates.length === 2
        ? 'grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-6 lg:gap-8'
        : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto gap-6 lg:gap-8';

  return (
    <section
      className="py-16 sm:py-20 bg-juplu-mintLight/80 border-b border-sky-100"
      id="updates"
      aria-labelledby="updates-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          {badge && (
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider text-sky-800 bg-white shadow-sm mb-3">
              {badge}
            </span>
          )}
          <h2
            id="updates-heading"
            className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight"
          >
            {heading}
          </h2>
          {subtitle && (
            <p className="mt-3 text-base sm:text-lg text-gray-700">
              {subtitle}
            </p>
          )}
        </div>

        <div className={gridClass}>
          {updates.map((update) => (
            <UpdateCard key={update.id} update={update} />
          ))}
        </div>
      </div>
    </section>
  );
};
