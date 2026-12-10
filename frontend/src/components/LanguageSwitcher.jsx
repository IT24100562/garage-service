import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    i18n.changeLanguage(newLang);
    localStorage.setItem('language', newLang);
    document.documentElement.lang = newLang;
  };

  return (
    <label className="glass-btn glass-btn--compact language-switcher" style={{ cursor: 'pointer', gap: '10px' }}>
      <span aria-hidden="true">🌐</span>
      <select
        value={i18n.language}
        onChange={handleLanguageChange}
        aria-label="Select language"
        style={{
          background: 'transparent',
          color: '#ffffff',
          border: 'none',
          fontWeight: 600,
          outline: 'none',
          cursor: 'pointer'
        }}
      >
        <option value="en" style={{ color: '#0b1224' }}>English</option>
        <option value="si" style={{ color: '#0b1224' }}>සිංහල</option>
        <option value="ta" style={{ color: '#0b1224' }}>தமிழ்</option>
      </select>
    </label>
  );
};

export default LanguageSwitcher;
