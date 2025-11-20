import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface HeroProps {
  onExplore: () => void;
}

function Hero({ onExplore }: HeroProps) {
  const { t } = useLanguage();
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      >
        <div className="absolute inset-0 bg-slate-900/50"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
        <h1 className="text-5xl md:text-7xl font-light tracking-wide mb-6 animate-fade-in">
          {t('hero.title')}
          <br />
          {t('hero.subtitle')}
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
          {t('hero.description')}
        </p>
        <button
          onClick={onExplore}
          className="group inline-flex items-center space-x-2 bg-white text-slate-900 px-8 py-4 hover:bg-slate-100 transition-all duration-300"
        >
          <span className="tracking-wide uppercase text-sm font-medium">{t('hero.explore')}</span>
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
