import { useState, useEffect } from 'react';
import { Menu, X, Languages } from 'lucide-react';
import Hero from './Hero';
import About from './About';
import Projects from './Projects';
import Services from './Services';
import Contact from './Contact';
import Footer from './Footer';
import { useLanguage } from '../contexts/LanguageContext';

function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className={`text-2xl font-light tracking-wider ${scrolled ? 'text-slate-900' : 'text-white'}`}>
              ECO ARCHITECTURE
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {['home', 'about', 'projects', 'services', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`text-sm tracking-wide uppercase transition-colors ${
                  scrolled
                    ? 'text-slate-600 hover:text-slate-900'
                    : 'text-white hover:text-white/80'
                }`}
              >
                {t(`nav.${item}`)}
              </button>
            ))}
            <button
              onClick={toggleLanguage}
              className={`flex items-center space-x-2 px-4 py-2 border transition-all ${
                scrolled
                  ? 'border-slate-300 text-slate-900 hover:bg-slate-100'
                  : 'border-white/30 text-white hover:bg-white/10'
              }`}
              title="Change Language"
            >
              <Languages size={18} />
              <span className="text-sm font-medium">{language.toUpperCase()}</span>
            </button>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden ${scrolled ? 'text-slate-900' : 'text-white'}`}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200 shadow-lg">
            <div className="px-6 py-4 space-y-4">
              {['home', 'about', 'projects', 'services', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left text-slate-600 hover:text-slate-900 text-sm tracking-wide uppercase"
                >
                  {t(`nav.${item}`)}
                </button>
              ))}
              <button
                onClick={toggleLanguage}
                className="flex items-center space-x-2 px-4 py-2 border border-slate-300 text-slate-900 hover:bg-slate-100 transition-all w-full justify-center"
              >
                <Languages size={18} />
                <span className="text-sm font-medium">{language.toUpperCase()}</span>
              </button>
            </div>
          </div>
        )}
      </nav>

      <Hero onExplore={() => scrollToSection('about')} />
      <About />
      <Projects />
      <Services />
      <Contact />
      <Footer />
    </>
  );
}

export default Home;
