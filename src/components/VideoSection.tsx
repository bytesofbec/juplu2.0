import React from 'react';
import { HOMEPAGE_CONTENT, extractYoutubeVideoId } from '../data/content';

export const VideoSection: React.FC = () => {
  const { visible, badge, heading, subtitle, youtubeUrlOrId } = HOMEPAGE_CONTENT.videoSection;
  const videoId = extractYoutubeVideoId(youtubeUrlOrId);

  if (!visible || !videoId) {
    return null;
  }

  return (
    <section className="py-16 bg-juplu-cyan/15 border-b border-sky-100" id="video">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          {badge && (
            <span className="inline-block px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider text-sky-800 bg-white/80 mb-2">
              {badge}
            </span>
          )}
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
            {heading}
          </h2>
          {subtitle && (
            <p className="mt-2 text-sm sm:text-base text-gray-600">
              {subtitle}
            </p>
          )}
        </div>

        <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-black aspect-video">
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src={`https://www.youtube.com/embed/${videoId}`}
            title={heading || 'Juplu Healthy Snacks Video'}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
};
