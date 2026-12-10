import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import toast, { Toaster } from 'react-hot-toast';

const Contact = () => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const whatsappNumber = '94715264434';
      const whatsappMessage = [
        'New Contact Form Message',
        '',
        `Your Name: ${formData.name}`,
        `Email Address: ${formData.email}`,
        `Phone Number: ${formData.phone}`,
        `Subject: ${formData.subject}`,
        `Your Message: ${formData.message}`
      ].join('\n');

      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
      window.location.href = whatsappUrl;

      toast.success('Opening WhatsApp message...');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      toast.error('Unable to open WhatsApp. Please try again.');
      console.error('Error opening WhatsApp:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page-flow page-main contact-page">
      <Toaster position="top-center" />

      <div className="contact-shell">
        <div className="contact-head">
          <h1 className="contact-title">
            {t('contact.title')}
          </h1>
          <p className="contact-subtitle">
            {t('contact.subtitle')}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="contact-form glass-panel glass-panel--strong"
        >
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">
                {t('contact.name')}
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                {t('contact.email')}
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">
                {t('contact.phone')}
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                {t('contact.subject')}
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: '24px' }}>
            <label className="form-label">
              {t('contact.message')}
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="6"
              className="form-textarea"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="glass-btn glass-btn--red glass-btn--blink submit-btn"
            style={{
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.5 : 1,
              transition: 'all 0.3s'
            }}
          >
            {loading ? t('contact.sending') : t('contact.send')}
          </button>
        </form>

        <section className="location-map-card glass-panel glass-panel--strong" aria-label="Location map">
          <div className="location-map-head">
            <h2>Location Map</h2>
            <p>Welevaththa road , Monaragala</p>
          </div>
          <div className="location-map-frame-wrap">
            <iframe
              title="Welevaththa road, Monaragala map"
              src="https://www.google.com/maps?q=Welevaththa+road,+Monaragala&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="location-map-frame"
            />
          </div>
        </section>
      </div>
    </main>
  );
};

export default Contact;
