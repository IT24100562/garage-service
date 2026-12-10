import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const Home = () => {
  const { t } = useTranslation();

  const serviceCards = [
    { title: t('services.premiumWash.title'), desc: t('services.premiumWash.description'), img: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1600&q=80' },
    { title: t('services.fullCleaning.title'), desc: t('services.fullCleaning.description'), img: 'https://images.pexels.com/photos/5233285/pexels-photo-5233285.jpeg?auto=compress&cs=tinysrgb&w=1600' },
    { title: t('services.bodyWork.title'), desc: t('services.bodyWork.description'), img: 'https://images.pexels.com/photos/6870310/pexels-photo-6870310.jpeg?auto=compress&cs=tinysrgb&w=1600' },
    { title: t('services.paintRepair.title'), desc: t('services.paintRepair.description'), img: 'https://images.pexels.com/photos/6870314/pexels-photo-6870314.jpeg?auto=compress&cs=tinysrgb&w=1600' },
    { title: t('services.tyreAirFilling.title'), desc: t('services.tyreAirFilling.description'), img: 'https://images.pexels.com/photos/3807450/pexels-photo-3807450.jpeg?auto=compress&cs=tinysrgb&w=1600' },
    { title: t('services.mechanicalWork.title'), desc: t('services.mechanicalWork.description'), img: 'https://images.pexels.com/photos/4116221/pexels-photo-4116221.jpeg?auto=compress&cs=tinysrgb&w=1600' },
    { title: t('services.electricalWork.title'), desc: t('services.electricalWork.description'), img: 'https://images.pexels.com/photos/4116193/pexels-photo-4116193.jpeg?auto=compress&cs=tinysrgb&w=1600' },
    { title: t('services.engineOilService.title'), desc: t('services.engineOilService.description'), img: 'https://images.pexels.com/photos/2244746/pexels-photo-2244746.jpeg?auto=compress&cs=tinysrgb&w=1600' }
  ];

  return (
    <main className="page-flow page-main home-page" style={{ paddingTop: '80px' }}>
      <section className="hero section-block glass-panel glass-panel--strong">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="hero-video"
        >
          <source src="/videos/showcase.mp4" type="video/mp4" />
        </video>

        <div className="hero-overlay" />

        <div className="container hero-content">
          <div>
            <div className="hero-badge">
              {t('hero.badge')}
            </div>
            <h1 className="hero-title">
              {t('hero.title')} <span className="hero-highlight">{t('hero.titleHighlight')}</span>
            </h1>
            <p className="hero-description">
              {t('hero.description')}
            </p>
            <div className="action-row">
              <Link
                to="/contact"
                className="glass-btn glass-btn--amber glass-btn--blink"
              >
                {t('hero.enquireWhatsApp')}
              </Link>
              <a
                href="tel:+94772579756"
                className="glass-btn glass-btn--red glass-btn--blink"
              >
                {t('hero.callNow')}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block glass-panel home-services">
        <div className="container">
          <h2 className="section-title">
            Our Services
          </h2>
          <div className="service-preview-grid">
            {serviceCards.map((service) => (
              <article key={service.title} className="service-preview-card">
                <img src={service.img} alt={service.title} className="service-preview-image" />
                <div className="service-preview-body">
                  <h3 className="service-preview-title">
                    {service.title}
                  </h3>
                  <p className="service-preview-desc">
                    {service.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container">
          <h2 className="cta-title">
            {t('cta.title')}
          </h2>
          <p className="cta-desc">
            {t('cta.description')}
          </p>
          <Link
            to="/contact"
            className="glass-btn glass-btn--amber glass-btn--blink"
          >
            {t('cta.schedule')}
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Home;
