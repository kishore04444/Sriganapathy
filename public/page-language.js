(() => {
  const labels = {
    en: { toggle: 'Switch to Tamil', button: 'தமிழ்' },
    ta: { toggle: 'Switch to English', button: 'English' },
  };
  let language = localStorage.getItem('sg-lang') === 'ta' ? 'ta' : 'en';
  const toggle = document.querySelector('[data-lang-toggle]');

  const applyLanguage = () => {
    document.documentElement.lang = language;
    document.querySelectorAll('[data-en][data-ta]').forEach((element) => { element.textContent = element.dataset[language]; });
    toggle.textContent = labels[language].button;
    toggle.lang = language === 'en' ? 'ta' : 'en';
    toggle.setAttribute('aria-label', labels[language].toggle);
  };

  toggle.addEventListener('click', () => {
    language = language === 'en' ? 'ta' : 'en';
    localStorage.setItem('sg-lang', language);
    applyLanguage();
  });
  applyLanguage();
})();
