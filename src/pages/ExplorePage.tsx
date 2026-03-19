import { useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import Header from '@/components/Layout/Header';
import { CAFES } from '@/data/cafes';
import { Cafe, Neighborhood, PriceRange } from '@/types';

export default function ExplorePage() {
  const { language } = useLanguage();
  const [neighborhoodFilter, setNeighborhoodFilter] = useState<Neighborhood | 'all'>('all');
  const [priceFilter, setPriceFilter] = useState<PriceRange | 'all'>('all');

  const filteredCafes = CAFES.filter(cafe => {
    if (neighborhoodFilter !== 'all' && cafe.neighborhood !== neighborhoodFilter) return false;
    if (priceFilter !== 'all' && cafe.price_range !== priceFilter) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-cream-100 mosaic-bg">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-5xl font-display font-bold text-espresso-800 mb-8 text-center">
          All Cafés in Barcelona
        </h1>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-espresso-700 mb-2">
                Neighborhood
              </label>
              <select
                value={neighborhoodFilter}
                onChange={(e) => setNeighborhoodFilter(e.target.value as Neighborhood | 'all')}
                className="w-full px-4 py-2 border border-cream-300 rounded-lg focus:ring-2 focus:ring-terracotta-500 focus:border-transparent"
              >
                <option value="all">All Neighborhoods</option>
                <option value="poblenou">Poblenou</option>
                <option value="eixample">Eixample</option>
                <option value="born">Born / Gòtic</option>
                <option value="gracia">Gràcia</option>
                <option value="raval">Raval</option>
                <option value="sant_antoni">Sant Antoni</option>
                <option value="sarria">Sarrià / Zona Alta</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-espresso-700 mb-2">
                Price Range
              </label>
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value as PriceRange | 'all')}
                className="w-full px-4 py-2 border border-cream-300 rounded-lg focus:ring-2 focus:ring-terracotta-500 focus:border-transparent"
              >
                <option value="all">All Prices</option>
                <option value={1}>€ (Under €5)</option>
                <option value={2}>€€ (€5-12)</option>
                <option value={3}>€€€ (€12+)</option>
              </select>
            </div>
          </div>

          <div className="mt-4 text-sm text-espresso-600">
            Showing {filteredCafes.length} cafés
          </div>
        </div>

        {/* Cafe grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCafes.map(cafe => (
            <CafeCard key={cafe.id} cafe={cafe} language={language} />
          ))}
        </div>
      </main>
    </div>
  );
}

function CafeCard({ cafe, language }: { cafe: Cafe; language: 'en' | 'es' }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-6">
        <h3 className="text-2xl font-display font-bold text-espresso-800 mb-2">
          {cafe.name}
        </h3>
        
        <p className="text-sm text-espresso-600 mb-4">
          {language === 'en' ? cafe.description_en : cafe.description_es}
        </p>

        <div className="flex items-center gap-4 mb-4">
          <span className="text-sm font-medium text-espresso-700">
            ⭐ {cafe.rating}
          </span>
          <span className="text-sm font-medium text-espresso-700">
            {'€'.repeat(cafe.price_range)}
          </span>
          <span className="text-sm text-espresso-600 capitalize">
            {cafe.neighborhood.replace('_', ' ')}
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {cafe.tags.slice(0, 3).map(tag => (
            <span
              key={tag}
              className="px-2 py-1 bg-cream-200 text-espresso-700 text-xs rounded-full"
            >
              {tag.replace('-', ' ')}
            </span>
          ))}
        </div>

        <a
          href={cafe.google_maps_url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-terracotta-600 hover:text-terracotta-700 font-medium text-sm"
        >
          View on Map →
        </a>
      </div>
    </div>
  );
}
