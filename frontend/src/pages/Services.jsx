import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const Services = () => {
  const { t } = useTranslation();

  const services = [
    {
      title: t('services.premiumWash.title'),
      description: t('services.premiumWash.description'),
      badge: t('services.premiumWash.badge'),
      image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1600&q=80',
      duration: t('servicePage.durations.wash'),
      price: t('servicePage.pricing.wash'),
      outcome: t('servicePage.outcomes.wash')
    },
    {
      title: t('services.fullCleaning.title'),
      description: t('services.fullCleaning.description'),
      badge: t('services.fullCleaning.badge'),
      image: 'https://images.pexels.com/photos/5233285/pexels-photo-5233285.jpeg?auto=compress&cs=tinysrgb&w=1600',
      duration: t('servicePage.durations.cleaning'),
      price: t('servicePage.pricing.cleaning'),
      outcome: t('servicePage.outcomes.cleaning')
    },
    {
      title: t('services.bodyWork.title'),
      description: t('services.bodyWork.description'),
      badge: t('services.bodyWork.badge'),
      image: 'https://images.pexels.com/photos/6870310/pexels-photo-6870310.jpeg?auto=compress&cs=tinysrgb&w=1600',
      duration: t('servicePage.durations.body'),
      price: t('servicePage.pricing.body'),
      outcome: t('servicePage.outcomes.body')
    },
    {
      title: t('services.mechanicalWork.title'),
      description: t('services.mechanicalWork.description'),
      badge: t('services.mechanicalWork.badge'),
      image: 'https://images.pexels.com/photos/4116221/pexels-photo-4116221.jpeg?auto=compress&cs=tinysrgb&w=1600',
      duration: t('servicePage.durations.mechanical'),
      price: t('servicePage.pricing.mechanical'),
      outcome: t('servicePage.outcomes.mechanical')
    },
    {
      title: t('services.electricalWork.title'),
      description: t('services.electricalWork.description'),
      badge: t('services.electricalWork.badge'),
      image: 'https://images.pexels.com/photos/4116193/pexels-photo-4116193.jpeg?auto=compress&cs=tinysrgb&w=1600',
      duration: t('servicePage.durations.electrical'),
      price: t('servicePage.pricing.electrical'),
      outcome: t('servicePage.outcomes.electrical')
    },
    {
      title: t('services.engineOilService.title'),
      description: t('services.engineOilService.description'),
      badge: t('services.engineOilService.badge'),
      image: 'https://images.pexels.com/photos/2244746/pexels-photo-2244746.jpeg?auto=compress&cs=tinysrgb&w=1600',
      duration: t('servicePage.durations.engineOil'),
      price: t('servicePage.pricing.engineOil'),
      outcome: t('servicePage.outcomes.engineOil')
    }
  ];

  const trustItems = [
    t('trust.reliability.title'),
    t('trust.expertise.title'),
    t('trust.cleanliness.title')
  ];

  return (
    <main className="page-flow page-main services-page">
      <div className="services-shell">
        <div className="services-head">
          <p className="services-kicker">{t('servicePage.kicker')}</p>
          <h1 className="services-title">{t('nav.services')}</h1>
          <p className="services-subtitle">{t('servicePage.subtitle')}</p>
        </div>

        <div className="service-trust-strip">
          {trustItems.map((item) => (
            <div key={item} className="service-trust-item">{item}</div>
          ))}
        </div>

        <div className="services-grid-modern">
          {services.map((service) => (
            <article key={service.title} className="service-card-modern">
              <img src={service.image} alt={service.title} className="service-card-image" />
              <div className="service-card-content">
                <div className="service-card-top">
                  <span className="service-badge-modern">{service.badge}</span>
                </div>

                <h3 className="service-title-modern">{service.title}</h3>
                <p className="service-desc-modern">{service.description}</p>

                <div className="service-meta-row">
                  <div>
                    <p className="service-meta-label">{t('servicePage.duration')}</p>
                    <p className="service-meta-value">{service.duration}</p>
                  </div>
                  <div>
                    <p className="service-meta-label">{t('servicePage.startingFrom')}</p>
                    <p className="service-meta-value">{service.price}</p>
                  </div>
                </div>

                <div className="service-outcome-box">
                  <p className="service-meta-label">{t('servicePage.outcomeTitle')}</p>
                  <p className="service-outcome-text">{service.outcome}</p>
                </div>

                <div className="service-card-actions">
                  <Link to="/contact" className="glass-btn glass-btn--amber glass-btn--blink glass-btn--compact">
                    {t('servicePage.bookNow')}
                  </Link>
                  <a href="tel:0715264434" className="glass-btn glass-btn--red glass-btn--compact">
                    {t('servicePage.callNow')}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="services-bottom-cta">
          <h2>{t('servicePage.bottomTitle')}</h2>
          <p>{t('servicePage.bottomDescription')}</p>
          <Link to="/contact" className="glass-btn glass-btn--amber glass-btn--blink">
            {t('cta.schedule')}
          </Link>
        </div>
      </div>

    </main>
  );
};

export default Services;
