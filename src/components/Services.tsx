import { Compass, PencilRuler, Home, Lightbulb, TreePine, ClipboardCheck } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useLanguage } from '../contexts/LanguageContext';

function Services() {
  const { t } = useLanguage();

  const services = [
    {
      icon: Compass,
      title: t('services.masterPlanning.title'),
      description: t('services.masterPlanning.description'),
    },
    {
      icon: PencilRuler,
      title: t('services.architecturalDesign.title'),
      description: t('services.architecturalDesign.description'),
    },
    {
      icon: Home,
      title: t('services.interiorDesign.title'),
      description: t('services.interiorDesign.description'),
    },
    {
      icon: Lightbulb,
      title: t('services.conceptDevelopment.title'),
      description: t('services.conceptDevelopment.description'),
    },
    {
      icon: TreePine,
      title: t('services.sustainableSolutions.title'),
      description: t('services.sustainableSolutions.description'),
    },
    {
      icon: ClipboardCheck,
      title: t('services.projectManagement.title'),
      description: t('services.projectManagement.description'),
    },
  ];

  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimation();

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-1000 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-light text-slate-900 mb-6">{t('services.title')}</h2>
          <div className="w-20 h-1 bg-slate-900 mx-auto mb-6"></div>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">
            {t('services.description')}
          </p>
        </div>

        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`group p-8 bg-slate-50 hover:bg-slate-900 transition-all duration-700 cursor-pointer ${
                  gridVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-900 text-white group-hover:bg-white group-hover:text-slate-900 transition-all duration-500 mb-6">
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-medium text-slate-900 group-hover:text-white mb-4 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 group-hover:text-white/90 leading-relaxed transition-colors">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;
