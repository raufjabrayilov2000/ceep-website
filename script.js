const translations = {
  az: {
    title: 'CEEP — Avropa Təhsil Proqramları Mərkəzi', description: 'CEEP — Avropa təhsili, beynəlxalq əlaqələr və yeni imkanlar arasında körpü.', navAbout: 'Haqqımızda', navWork: 'Fəaliyyətimiz', navPeople: 'Komandamız', navContact: 'Əlaqə', heroLine1: 'Təhsil', heroLine2: 'dünyalar açır', heroDescription: 'CEEP Azərbaycanlı tələbələri Avropada akademik imkanlar və unudulmaz təcrübələrlə bir araya gətirir.', workHeading: 'Daha geniş<br>imkanlar dünyası', workOneTitle: 'İmkanları kəşf et', workOneText: 'Avropada təhsil və akademik inkişaf üçün yeni yolları kəşf et.', workTwoTitle: 'İnamla hazırlaş', workTwoText: 'Beynəlxalq akademik mühitdə inkişaf etmək üçün bilik və bacarıqlarını gücləndir.', workThreeTitle: 'Əlaqə qur və inkişaf et', workThreeText: 'Səyahətini dəstəkləyən və sərhədlərdən kənarda qapılar açan şəbəkəyə qoşul.', aboutLabel: 'CEEP HAQQINDA', aboutHeading: 'Təhsil sərhədləri aşanda, imkanlar genişlənir.', aboutLead: 'Biz inanırıq ki, təhsil yalnız bilik əldə etmək deyil, həm də dünyaya yeni baxış qazanmaqdır.', aboutText: 'CEEP — Center for European Education Programs — tələbələri Avropanın akademik mühiti ilə birləşdirir. Seminarlar, praktiki görüşlər və mədəni təcrübələr vasitəsilə şəxsi və peşəkar inkişaf üçün yeni əlaqələr qurmağa kömək edirik.', peopleLabel: 'BİZİM İNSANLAR', peopleHeading: 'CEEP-in arxasındakı insanlar.', peopleIntro: 'Ortaq məqsəd ətrafında birləşən komandamız təhsil, əlaqələr və yeni perspektivlər üçün çalışır.', raufRole: 'Təsisçi və icraçı direktor', samaRole: 'İdarəetmə rəhbəri', ayselRole: 'Akademik şuranın sədri', contactLabel: 'ƏLAQƏ', contactHeading: 'Gəlin, birlikdə yeni üfüqlər açaq.', contactText: 'CEEP haqqında daha çox öyrənmək və ya əməkdaşlıq imkanlarını müzakirə etmək istəyirsiniz? Bizimlə əlaqə saxlayın.', contactButton: 'Bizimlə əlaqə saxlayın', footerText: 'Təhsil vasitəsilə dünyaları birləşdiririk.', navLabel: 'Əsas naviqasiya', openMenu: 'Menyunu aç', closeMenu: 'Menyunu bağla', aboutLink: 'Haqqımızda daha çox', contactLink: 'Bizimlə əlaqə'
  },
  en: {
    title: 'CEEP — Center for European Education Programs', description: 'CEEP connects people with European education, international connections and new opportunities.', navAbout: 'About', navWork: 'What we do', navPeople: 'Our people', navContact: 'Contact', heroLine1: 'Education', heroLine2: 'opens worlds', heroDescription: 'CEEP connects students from Azerbaijan with academic opportunities and lasting experiences across Europe.', workHeading: 'A wider world<br>of opportunity', workOneTitle: 'Explore opportunities', workOneText: 'Discover quality study and research options across Europe.', workTwoTitle: 'Prepare with confidence', workTwoText: 'Build the knowledge and skills to thrive in international academic environments.', workThreeTitle: 'Connect and grow', workThreeText: 'Join a network that supports your journey and opens doors beyond borders.', aboutLabel: 'ABOUT CEEP', aboutHeading: 'When education crosses borders, possibilities grow.', aboutLead: 'We believe education is not just about gaining knowledge, but about discovering new ways to see the world.', aboutText: 'CEEP — the Center for European Education Programs — connects students with the European academic community. Through seminars, practical workshops and cultural experiences, we help people build connections for personal and professional growth.', peopleLabel: 'OUR PEOPLE', peopleHeading: 'The people behind CEEP.', peopleIntro: 'United by a shared purpose, our team works to create opportunities for learning, connection and new perspectives.', raufRole: 'Founder and Executive Director', samaRole: 'Head of Management', ayselRole: 'Chair of the Academic Board', contactLabel: 'CONTACT', contactHeading: 'Let’s open new horizons together.', contactText: 'Would you like to learn more about CEEP or explore a collaboration? We would love to hear from you.', contactButton: 'Get in touch', footerText: 'Connecting worlds through education.', navLabel: 'Main navigation', openMenu: 'Open menu', closeMenu: 'Close menu', aboutLink: 'Learn more about us', contactLink: 'Contact us'
  }
};

const languageButtons = document.querySelectorAll('[data-language]');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
let currentLanguage = 'az';

function setLanguage(language) {
  currentLanguage = language;
  const copy = translations[language];
  document.documentElement.lang = language;
  document.title = copy.title;
  document.querySelector('meta[name="description"]').setAttribute('content', copy.description);
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const value = copy[element.dataset.i18n];
    if (element.dataset.i18n === 'workHeading') element.innerHTML = value;
    else element.textContent = value;
  });
  document.querySelectorAll('[data-alt-az]').forEach((image) => { image.alt = image.dataset[language === 'az' ? 'altAz' : 'altEn']; });
  languageButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.language === language)));
  navigation.setAttribute('aria-label', copy.navLabel);
  menuButton.setAttribute('aria-label', menuButton.getAttribute('aria-expanded') === 'true' ? copy.closeMenu : copy.openMenu);
  document.querySelectorAll('.opportunity a').forEach((link, index) => link.setAttribute('aria-label', index === 2 ? copy.contactLink : copy.aboutLink));
  try { localStorage.setItem('ceep-language', language); } catch (_) {}
}

languageButtons.forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.language)));
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? translations[currentLanguage].closeMenu : translations[currentLanguage].openMenu);
  navigation.classList.toggle('is-open', open);
});
navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  navigation.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', translations[currentLanguage].openMenu);
}));
document.getElementById('year').textContent = new Date().getFullYear();
try { const savedLanguage = localStorage.getItem('ceep-language'); if (savedLanguage === 'en' || savedLanguage === 'az') setLanguage(savedLanguage); } catch (_) {}
