import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '@/i18n/LanguageContext';
import Header from '@/components/Layout/Header';

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-cream-100 mosaic-bg">
      <Header />
      
      <main className="max-w-6xl mx-auto px-4 py-16">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h1 className="text-6xl md:text-7xl font-display font-bold text-espresso-800 mb-6 leading-tight">
            {t('hero_title')}
          </h1>
          <p className="text-xl md:text-2xl text-espresso-600 mb-10 max-w-2xl mx-auto">
            {t('hero_subtitle')}
          </p>
          <Link to="/quiz">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary text-lg px-12 py-5"
            >
              {t('cta_start')} ☕
            </motion.button>
          </Link>
        </motion.div>

        {/* How It Works */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl font-display font-bold text-center text-espresso-800 mb-12">
            {t('how_it_works_title')}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: 1, text: t('how_step1') },
              { step: 2, text: t('how_step2') },
              { step: 3, text: t('how_step3') },
            ].map(({ step, text }) => (
              <div key={step} className="text-center">
                <div className="w-16 h-16 bg-terracotta-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step}
                </div>
                <p className="text-lg text-espresso-700">{text}</p>
              </div>
            ))}
          </div>
        </motion.section>
      </main>
    </div>
  );
}
