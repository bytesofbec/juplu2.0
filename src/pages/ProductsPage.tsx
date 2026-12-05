import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS, PRODUCTS_PAGE_CONTENT, SITE_INFO, getSafeUrl } from '../data/content';
import { ProductCard } from '../components/ProductCard';
import { ProductModal } from '../components/ProductModal';
import { Product } from '../types';
import { Sparkles, ShoppingBag, ShieldCheck, Zap, Heart } from 'lucide-react';

function getBenefitCardStyle(icon: string, idx: number) {
  const palettes = [
    { bg: 'bg-sky-50 border-sky-100', iconColor: 'text-sky-600' },
    { bg: 'bg-emerald-50 border-emerald-100', iconColor: 'text-emerald-600' },
    { bg: 'bg-amber-50 border-amber-100', iconColor: 'text-amber-600' }
  ];
  const palette = palettes[idx % palettes.length];

  switch (icon) {
    case 'Heart':
      return { ...palette, Icon: Heart };
    case 'ShieldCheck':
      return { ...palette, Icon: ShieldCheck };
    case 'Sparkles':
      return { ...palette, Icon: Sparkles };
    default:
      return { ...palette, Icon: Zap };
  }
}

export const ProductsPage: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'spicy' | 'classic'>('all');

  const { badge, heading, subtitle, whyChooseSection, wholesaleBanner } = PRODUCTS_PAGE_CONTENT;
  const wholesaleLink = getSafeUrl(wholesaleBanner.buttonUrl || SITE_INFO.bulkOrderUrl);

  const filteredProducts = PRODUCTS.filter((p) => {
    const searchable = `${p.id} ${p.title} ${p.flavorProfile}`.toLowerCase();
    if (activeFilter === 'spicy') {
      return searchable.includes('mirch') || searchable.includes('spicy') || searchable.includes('masala');
    }
    if (activeFilter === 'classic') {
      return searchable.includes('pepper') || searchable.includes('salt') || searchable.includes('classic');
    }
    return true;
  });

  return (
    <div className="pt-24 pb-20 bg-juplu-mintLight min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 pt-8">
          {badge && (
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider text-sky-800 bg-white shadow-sm mb-3">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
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

          {/* Filter Pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2 sm:gap-3">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all ${
                activeFilter === 'all'
                  ? 'bg-juplu-dark text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-sky-50 border border-sky-100'
              }`}
            >
              All Flavors ({PRODUCTS.length})
            </button>
            <button
              onClick={() => setActiveFilter('spicy')}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all ${
                activeFilter === 'spicy'
                  ? 'bg-juplu-dark text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-sky-50 border border-sky-100'
              }`}
            >
              Spicy & Tangy
            </button>
            <button
              onClick={() => setActiveFilter('classic')}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all ${
                activeFilter === 'classic'
                  ? 'bg-juplu-dark text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-sky-50 border border-sky-100'
              }`}
            >
              Classic & Peppery
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto mb-20">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={(p) => setSelectedProduct(p)}
            />
          ))}
        </div>

        {/* Superfood Benefits Table / Callout */}
        {whyChooseSection.visible && whyChooseSection.cards.length > 0 && (
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-sky-100 max-w-5xl mx-auto mb-16">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                {whyChooseSection.heading}
              </h2>
              {whyChooseSection.subtitle && (
                <p className="mt-2 text-sm text-gray-600">
                  {whyChooseSection.subtitle}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {whyChooseSection.cards.map((card, idx) => {
                const { bg, iconColor, Icon } = getBenefitCardStyle(card.icon, idx);
                return (
                  <div key={`${card.title}-${idx}`} className={`p-5 rounded-2xl border space-y-2 ${bg}`}>
                    <Icon className={`w-6 h-6 ${iconColor}`} />
                    <h4 className="font-extrabold text-gray-900">{card.title}</h4>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Bulk Wholesale Banner */}
        {wholesaleBanner.visible && (
          <div className="bg-gradient-to-r from-sky-600 to-juplu-cyan rounded-3xl p-8 sm:p-10 text-white shadow-xl max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-2xl font-black">{wholesaleBanner.heading}</h3>
              {wholesaleBanner.description && (
                <p className="text-sky-100 text-sm max-w-xl">
                  {wholesaleBanner.description}
                </p>
              )}
            </div>
            {wholesaleLink && wholesaleBanner.buttonText && (
              wholesaleLink.isInternal ? (
                <Link
                  to={wholesaleLink.href}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-sky-900 font-extrabold text-sm uppercase tracking-wider shadow-lg hover:bg-gray-100 transition-all flex-shrink-0"
                >
                  <ShoppingBag className="w-4 h-4" />
                  {wholesaleBanner.buttonText}
                </Link>
              ) : (
                <a
                  href={wholesaleLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-sky-900 font-extrabold text-sm uppercase tracking-wider shadow-lg hover:bg-gray-100 transition-all flex-shrink-0"
                >
                  <ShoppingBag className="w-4 h-4" />
                  {wholesaleBanner.buttonText}
                </a>
              )
            )}
          </div>
        )}

      </div>

      {/* Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
};
