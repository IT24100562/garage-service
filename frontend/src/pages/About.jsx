import { useTranslation } from 'react-i18next';

const About = () => {
  const { t } = useTranslation();

  return (
    <main className="page-flow page-main about-page">
      <section className="section-block glass-panel">
        <div className="container about-layout">
          <div className="about-visual">
            <img
              className="about-image"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVFfSqsrlhpZMyX5zJZUSCE1JC8wuk1gajzRhhT9IIrsTV3hxw709mzPYDMp4zrmtZuUS7jQAjlpc1_-5USkyajSBT2sv20S6FCzJpIGQqZqpUnVTYyUubkWQ1DSRXFQgv4S1QXN0OhW4udQqCbwXvN1h3yjw3cqkz51a4lboNdXBhhMjufrKnh20y08vyhvgqdVqyqTqiJtmYkrID2_Oma03y8TBusuFbFVAyVFP4-kvd5Dkh7b5tFe5OpDsAHy0Rw_dDqHNs7ahq"
              alt="Professional real garage vehicle service image"
            />
          </div>

          <div>
            <h2 className="about-title">
              Jegan Prime Auto Care
            </h2>
            <div className="about-text">
              <p>
                Jegan Prime Auto Care was established with a singular vision—to elevate everyday vehicle care to the standards of precision engineering. We believe that every vehicle deserves uncompromising attention, refined craftsmanship, and a level of care inspired by the world’s most advanced industries.
              </p>
              <p>
                Our team of brand-certified specialists approaches each vehicle with meticulous detail, transforming every wash into a bespoke detailing experience and every repair into a refined restoration.
              </p>
              <p>
                By focusing exclusively on cars, SUVs, and vans, we have curated our tools, environment, and expertise to perfectly complement the sophistication of modern vehicles and their finishes—delivering excellence with every touch.
              </p>
            </div>
            <div className="about-divider">
              <div className="about-line" />
              <p className="about-note">
                {t('about.badge')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
