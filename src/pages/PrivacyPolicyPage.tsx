import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { PRIVACY_POLICY_CONTENT } from '../data/content';
import { MarkdownContent } from '../components/MarkdownContent';

export const PrivacyPolicyPage: React.FC = () => {
  const { badge, heading, lastUpdated, body } = PRIVACY_POLICY_CONTENT;

  return (
    <div className="pt-24 pb-20 bg-juplu-mintLight min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12 pt-8">
          {badge && (
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider text-sky-800 bg-white shadow-sm mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-juplu-cyan" />
              {badge}
            </span>
          )}
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            {heading}
          </h1>
          {lastUpdated && (
            <p className="mt-2 text-sm text-gray-600">
              Last updated: {lastUpdated}
            </p>
          )}
        </div>

        {/* Content Box */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-sky-100 text-gray-700 leading-relaxed text-sm sm:text-base">
          <MarkdownContent content={body} />
        </div>

      </div>
    </div>
  );
};
