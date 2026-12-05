import React from 'react';
import { HOMEPAGE_CONTENT } from '../data/content';

export const GifSection: React.FC = () => {
  const { visible, heading, subtitle, image, imageAlt } = HOMEPAGE_CONTENT.gifSection;

  if (!visible) {
    return null;
  }

  return (
    <section className="py-12 bg-white/70 backdrop-blur-sm border-b border-sky-100" id="healthy-choice">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-2xl mx-auto mb-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
            {heading}
          </h2>
          {subtitle && (
            <p className="mt-2 text-sm sm:text-base text-gray-600">
              {subtitle}
            </p>
          )}
        </div>
        {image && (
          <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white inline-block max-w-full">
            <img
              src={image}
              alt={imageAlt || heading}
              className="w-full max-w-2xl h-auto object-cover"
            />
          </div>
        )}
      </div>
    </section>
  );
};
