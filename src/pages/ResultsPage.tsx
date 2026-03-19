import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '@/i18n/LanguageContext';
import Header from '@/components/Layout/Header';
import { QuizAnswers, ScoredCafe } from '@/types';
import { getTopRecommendations } from '@/utils/scoring';

export default function ResultsPage() {
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const [results, setResults] = useState<{
    perfect: ScoredCafe;
    balanced: ScoredCafe;
    hidden: ScoredCafe;
  } | null>(null);

  useEffect(() => {
    const answersJson = sessionStorage.getItem('quizAnswers');
    if (!answersJson) {
      navigate('/quiz');
      return;
    }

    const answers: QuizAnswers = JSON.parse(answersJson);
    const recommendations = getTopRecommendations(answers);
    setResults(recommendations);
  }, [navigate]);

  if (!results) {
    return <div>{t('loading')}</div>;
  }

  const categories = [
    {
      type: 'perfect',
      cafe: results.perfect,
      title: t('category_perfect'),
      subtitle: t('category_perfect_sub'),
      color: 'terracotta',
      icon: '⭐',
    },
    {
      type: 'balanced',
      cafe: results.balanced,
      title: t('category_balanced'),
      subtitle: t('category_balanced_sub'),
      color: 'sage',
      icon: '🎯',
    },
    {
      type: 'hidden',
      cafe: results.hidden,
      title: t('category_hidden'),
      subtitle: t('category_hidden_sub'),
      color: 'espresso',
      icon: '💎',
    },
  ];

  return (
    <div className="min-h-screen bg-cream-100 mosaic-bg">
      <Header />
      
      <main className="max-w-5xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-display font-bold text-espresso-800 mb-4">
            {t('results_title')}
          </h1>
        </motion.div>

        <div className="space-y-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.type}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="bg-white rounded-3xl shadow-lg overflow-hidden border-t-4"
              style={{ borderColor: getCategoryColor(category.color) }}
            >
              <div className="p-8">
                {/* Category header */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-4xl">{category.icon}</span>
                  <div>
                    <h2 className="text-2xl font-display font-bold text-espresso-800">
                      {category.title}
                    </h2>
                    <p className="text-sm text-espresso-600">{category.subtitle}</p>
                  </div>
                </div>

                {/* Cafe details */}
                <div className="bg-cream-50 rounded-2xl p-6 mb-4">
                  <h3 className="text-3xl font-display font-bold text-espresso-800 mb-2">
                    {category.cafe.name}
                  </h3>
                  
                  <p className="text-lg text-espresso-700 mb-4">
                    {language === 'en' 
                      ? category.cafe.description_en 
                      : category.cafe.description_es}
                  </p>

                  {/* Match reason */}
                  <div className="bg-terracotta-100 border-l-4 border-terracotta-500 p-4 mb-4">
                    <p className="text-sm font-semibold text-terracotta-800 mb-1">
                      Why this for you:
                    </p>
                    <p className="text-espresso-700">
                      {language === 'en' 
                        ? category.cafe.matchReason_en 
                        : category.cafe.matchReason_es}
                    </p>
                  </div>

                  {/* Details grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <div className="text-xs text-espresso-600 mb-1">Neighborhood</div>
                      <div className="font-medium text-espresso-800 capitalize">
                        {category.cafe.neighborhood.replace('_', ' ')}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-espresso-600 mb-1">Rating</div>
                      <div className="font-medium text-espresso-800">
                        ⭐ {category.cafe.rating}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-espresso-600 mb-1">Price</div>
                      <div className="font-medium text-espresso-800">
                        {'€'.repeat(category.cafe.price_range)}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-espresso-600 mb-1">Highlight</div>
                      <div className="font-medium text-espresso-800 text-sm">
                        {language === 'en' 
                          ? category.cafe.highlight_en 
                          : category.cafe.highlight_es}
                      </div>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {category.cafe.tags.slice(0, 4).map(tag => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-cream-200 text-espresso-700 text-sm rounded-full"
                      >
                        {tag.replace('-', ' ')}
                      </span>
                    ))}
                  </div>

                  {/* Address and map link */}
                  <div className="border-t border-cream-300 pt-4">
                    <p className="text-sm text-espresso-600 mb-2">{category.cafe.address}</p>
                    <a
                      href={category.cafe.google_maps_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-terracotta-600 hover:text-terracotta-700 font-medium"
                    >
                      {t('view_on_maps')} →
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/quiz">
            <button className="btn-secondary w-full sm:w-auto">
              {t('start_over')}
            </button>
          </Link>
          <Link to="/explore">
            <button className="btn-primary w-full sm:w-auto">
              {t('explore_all')}
            </button>
          </Link>
        </div>
      </main>
    </div>
  );
}

function getCategoryColor(color: string): string {
  const colors: Record<string, string> = {
    terracotta: '#f27d59',
    sage: '#748660',
    espresso: '#4a362c',
  };
  return colors[color] || colors.terracotta;
}
