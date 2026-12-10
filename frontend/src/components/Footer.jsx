import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  const { t } = useTranslation();
  const closedText = t('footer.closed').trim();

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-col footer-col--brand">
          <div className="footer-title">
            {t('footer.title')}
          </div>
          <p className="footer-text">
            {t('footer.description')}
          </p>
        </div>

        <div className="footer-menu-grid">
          <div className="footer-col">
            <h4 className="footer-heading">{t('footer.links')}</h4>
            <nav className="footer-links">
              <Link to="/" className="footer-link">
                {t('nav.home')}
              </Link>
              <Link to="/services" className="footer-link">
                {t('nav.services')}
              </Link>
              <Link to="/about" className="footer-link">
                {t('nav.about')}
              </Link>
              <Link to="/gallery" className="footer-link">
                {t('nav.gallery')}
              </Link>
            </nav>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">{t('footer.contact')}</h4>
            <nav className="footer-contact-list" aria-label="Footer contact details">
              <div className="footer-contact-item">
                <FaMapMarkerAlt className="footer-contact-icon" aria-hidden="true" />
                <a href="https://maps.google.com/?q=Welevaththa+road,+Monaragala" className="footer-link footer-contact-link" target="_blank" rel="noreferrer">
                  {t('footer.address')}
                </a>
              </div>
              <div className="footer-contact-item">
                <FaPhoneAlt className="footer-contact-icon" aria-hidden="true" />
                <a href="tel:+94772579756" className="footer-link footer-contact-link">
                  0772579756
                </a>
              </div>
              <div className="footer-contact-item">
                <FaWhatsapp className="footer-contact-icon" aria-hidden="true" />
                <a href="https://wa.me/94715264434" className="footer-link footer-contact-link">
                  0715264434
                </a>
              </div>
            </nav>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">{t('footer.operations')}</h4>
            <nav className="footer-links">
              <p className="footer-text">
                {t('footer.openingHours')}
              </p>
              <p className="footer-text">
                {t('footer.schedule')}
              </p>
              {closedText && (
                <p className="footer-text">
                  {closedText}
                </p>
              )}
            </nav>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p className="footer-text">
            {t('footer.copyright')}
          </p>
          <div className="footer-badges" aria-label="Security and quality badges">
            
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
