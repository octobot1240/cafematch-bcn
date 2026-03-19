import { useLanguage } from '@/i18n/LanguageContext';

export default function Header() {
  const { language, setLanguage } = useLanguage();

  return (
    <header className="bg-white border-b border-cream-300 py-4 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <h1 className="text-2xl font-display font-bold text-espresso-800">
          CaféMatch BCN
        </h1>
        
        <div className="flex gap-2">
          <button
            onClick={() => setLanguage('en')}
            className={`px-4 py-2 rounded-full font-medium transition-all ${
              language === 'en'
                ? 'bg-terracotta-500 text-white'
                : 'bg-cream-200 text-espresso-700 hover:bg-cream-300'
            }`}
          >
            EN
          </button>
          <button
            onClick={() => setLanguage('es')}
            className={`px-4 py-2 rounded-full font-medium transition-all ${
              language === 'es'
                ? 'bg-terracotta-500 text-white'
                : 'bg-cream-200 text-espresso-700 hover:bg-cream-300'
            }`}
          >
            ES
          </button>
        </div>
      </div>
    </header>
  );
}
