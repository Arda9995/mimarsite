import { Award, Users, Building2, Leaf } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useLanguage } from '../contexts/LanguageContext';

function About() {
  const { t } = useLanguage();

  const stats = [
    { icon: Building2, value: '250+', label: t('about.stats.projects') },
    { icon: Award, value: '45', label: t('about.stats.awards') },
    { icon: Users, value: '180+', label: t('about.stats.clients') },
    { icon: Leaf, value: '100%', label: t('about.stats.sustainable') },
  ];

  const { ref: textRef, isVisible: textVisible } = useScrollAnimation();
  const { ref: imageRef, isVisible: imageVisible } = useScrollAnimation();
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          <div
            ref={textRef}
            className={`transition-all duration-1000 ${
              textVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-light text-slate-900 mb-6 leading-tight">
              {t('about.title')}
            </h2>
            <div className="w-20 h-1 bg-slate-900 mb-8"></div>
            <p className="text-slate-600 leading-relaxed mb-6 text-lg">
              {t('about.description1')}
            </p>
            <p className="text-slate-600 leading-relaxed text-lg">
              {t('about.description2')}
            </p>
          </div>

          <div
            ref={imageRef}
            className={`relative transition-all duration-1000 delay-200 ${
              imageVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <img
              src="https://images.pexels.com/photos/3862135/pexels-photo-3862135.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Architecture studio"
              className="w-full h-96 object-cover shadow-2xl"
            />
            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-slate-100 -z-10"></div>
          </div>
        </div>

        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className={`text-center group transition-all duration-700 ${
                  statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-900 text-white mb-4 group-hover:bg-slate-700 transition-colors">
                  <Icon size={28} />
                </div>
                <div className="text-3xl font-light text-slate-900 mb-2">{stat.value}</div>
                <div className="text-sm text-slate-600 uppercase tracking-wide">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;
