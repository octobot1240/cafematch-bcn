import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '@/i18n/LanguageContext';
import Header from '@/components/Layout/Header';
import { QuizAnswers, Vibe, Neighborhood, PriceRange, Priority } from '@/types';
import { NEIGHBORHOODS } from '@/data/neighborhoods';

export default function QuizPage() {
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<QuizAnswers>({
    vibe: null,
    neighborhood: null,
    budget: null,
    dealbreakers: {},
    priority: null,
  });

  const totalSteps = 5;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      // Store answers in sessionStorage and navigate to results
      sessionStorage.setItem('quizAnswers', JSON.stringify(answers));
      navigate('/results');
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const canProceed = () => {
    switch (step) {
      case 1: return answers.vibe !== null;
      case 2: return answers.neighborhood !== null;
      case 3: return answers.budget !== null;
      case 4: return true; // Dealbreakers are optional
      case 5: return answers.priority !== null;
      default: return false;
    }
  };

  const vibeOptions: { value: Vibe; icon: string; label_en: string; label_es: string }[] = [
    { value: 'serious-coffee', icon: '☕', label_en: t('q1_serious_coffee'), label_es: 'Necesito café serio' },
    { value: 'food-first', icon: '🥐', label_en: t('q1_feed_me'), label_es: 'Primero necesito comer' },
    { value: 'work-friendly', icon: '💻', label_en: t('q1_work'), label_es: 'Necesito trabajar' },
    { value: 'chill', icon: '🌞', label_en: t('q1_chill'), label_es: 'Quiero relajarme' },
    { value: 'social', icon: '👫', label_en: t('q1_social'), label_es: 'Voy a ver a alguien' },
  ];

  return (
    <div className="min-h-screen bg-cream-100 mosaic-bg">
      <Header />
      
      <main className="max-w-3xl mx-auto px-4 py-12">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <button onClick={handleBack} className="text-espresso-600 hover:text-espresso-800">
              ← {t('back')}
            </button>
            <span className="text-sm text-espresso-600">
              {step} / {totalSteps}
            </span>
          </div>
          <div className="h-2 bg-cream-300 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-terracotta-500"
              initial={{ width: 0 }}
              animate={{ width: `${(step / totalSteps) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Question content */}
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-white rounded-3xl shadow-lg p-8 md:p-12"
        >
          {/* Step 1: Vibe */}
          {step === 1 && (
            <>
              <h2 className="text-3xl font-display font-bold text-espresso-800 mb-8">
                {t('q1_title')}
              </h2>
              <div className="space-y-4">
                {vibeOptions.map(option => (
                  <button
                    key={option.value}
                    onClick={() => setAnswers({ ...answers, vibe: option.value })}
                    className={`quiz-option w-full text-left flex items-center gap-4 ${
                      answers.vibe === option.value ? 'selected' : ''
                    }`}
                  >
                    <span className="text-4xl">{option.icon}</span>
                    <span className="text-lg font-medium">
                      {language === 'en' ? option.label_en : option.label_es}
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Step 2: Neighborhood */}
          {step === 2 && (
            <>
              <h2 className="text-3xl font-display font-bold text-espresso-800 mb-8">
                {t('q2_title')}
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(NEIGHBORHOODS).map(([key, value]) => (
                  <button
                    key={key}
                    onClick={() => setAnswers({ ...answers, neighborhood: key as Neighborhood })}
                    className={`quiz-option text-center py-6 ${
                      answers.neighborhood === key ? 'selected' : ''
                    }`}
                  >
                    <span className="text-lg font-medium">
                      {language === 'en' ? value.name_en : value.name_es}
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Step 3: Budget */}
          {step === 3 && (
            <>
              <h2 className="text-3xl font-display font-bold text-espresso-800 mb-8">
                {t('q3_title')}
              </h2>
              <div className="space-y-4">
                {[
                  { value: 1, label: t('q3_low'), desc: t('q3_low_desc') },
                  { value: 2, label: t('q3_mid'), desc: t('q3_mid_desc') },
                  { value: 3, label: t('q3_high'), desc: t('q3_high_desc') },
                ].map(option => (
                  <button
                    key={option.value}
                    onClick={() => setAnswers({ ...answers, budget: option.value as PriceRange })}
                    className={`quiz-option w-full text-left ${
                      answers.budget === option.value ? 'selected' : ''
                    }`}
                  >
                    <div className="text-xl font-bold text-terracotta-600 mb-1">
                      {option.label}
                    </div>
                    <div className="text-sm text-espresso-600">{option.desc}</div>
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Step 4: Dealbreakers */}
          {step === 4 && (
            <>
              <h2 className="text-3xl font-display font-bold text-espresso-800 mb-2">
                {t('q4_title')}
              </h2>
              <p className="text-espresso-600 mb-8">{t('q4_optional')}</p>
              <div className="space-y-3">
                {[
                  { key: 'vegan', label: t('q4_vegan'), icon: '🥬' },
                  { key: 'glutenFree', label: t('q4_gluten'), icon: '🍞' },
                  { key: 'dogFriendly', label: t('q4_dog'), icon: '🐕' },
                  { key: 'wifi', label: t('q4_wifi'), icon: '📶' },
                  { key: 'terrace', label: t('q4_terrace'), icon: '🌿' },
                  { key: 'sundayOpen', label: t('q4_sunday'), icon: '⏰' },
                ].map(option => (
                  <label
                    key={option.key}
                    className="quiz-option flex items-center gap-4 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={!!answers.dealbreakers[option.key as keyof typeof answers.dealbreakers]}
                      onChange={(e) =>
                        setAnswers({
                          ...answers,
                          dealbreakers: {
                            ...answers.dealbreakers,
                            [option.key]: e.target.checked,
                          },
                        })
                      }
                      className="w-5 h-5 text-terracotta-500 rounded border-cream-400 focus:ring-terracotta-500"
                    />
                    <span className="text-2xl">{option.icon}</span>
                    <span className="text-lg">{option.label}</span>
                  </label>
                ))}
              </div>
            </>
          )}

          {/* Step 5: Priority */}
          {step === 5 && (
            <>
              <h2 className="text-3xl font-display font-bold text-espresso-800 mb-8">
                {t('q5_title')}
              </h2>
              <div className="space-y-4">
                {[
                  { value: 'coffee' as Priority, label: t('q5_coffee') },
                  { value: 'food' as Priority, label: t('q5_food') },
                  { value: 'space' as Priority, label: t('q5_space') },
                  { value: 'location' as Priority, label: t('q5_location') },
                ].map(option => (
                  <button
                    key={option.value}
                    onClick={() => setAnswers({ ...answers, priority: option.value })}
                    className={`quiz-option w-full text-left ${
                      answers.priority === option.value ? 'selected' : ''
                    }`}
                  >
                    <span className="text-lg font-medium">{option.label}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Continue button */}
          <div className="mt-8 flex justify-end">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleNext}
              disabled={!canProceed()}
              className={`px-8 py-4 rounded-full font-semibold text-lg transition-all ${
                canProceed()
                  ? 'bg-terracotta-500 text-white shadow-lg hover:bg-terracotta-600'
                  : 'bg-cream-300 text-cream-500 cursor-not-allowed'
              }`}
            >
              {step === totalSteps ? t('results_title') : t('continue')}
            </motion.button>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
