const fs = require('fs');
const path = require('path');

const base = path.resolve(__dirname, '..');
const bgPath = path.join(base, 'src/app/coaching_areas/_src/i18n/locales/bg.json');
const bg = JSON.parse(fs.readFileSync(bgPath, 'utf8'));

// Bulgarian authentic translations for Career tips
bg.resources.career.tips = [
  {
    title: "Поставяйте си цели редовно",
    description: "Последователно си поставяйте постижими, краткосрочни цели, за да останете фокусирани.",
    icon: "Target"
  },
  {
    title: "Предизвиквайте себе си",
    description: "Стимулирайте се, като създавате краткосрочни цели, провеждате проучвания и усвоявате нови умения.",
    icon: "Flame"
  },
  {
    title: "Четете често",
    description: "Развивайте се, като се информирате за конкурентите, новите продукти, услуги и тенденции.",
    icon: "BookOpen"
  },
  {
    title: "Посещавайте обучения и семинари",
    description: "Участвайте в уъркшопи, сесии и събития във вашия сектор, за да учите, да се развивате и да създавате нови контакти.",
    icon: "GraduationCap"
  },
  {
    title: "Бъдете организирани",
    description: "Следете целите и задачите си, като организирате работата си и установите постоянен график.",
    icon: "LayoutGrid"
  }
];

fs.writeFileSync(bgPath, JSON.stringify(bg, null, 2), 'utf8');
console.log('Bulgarian career tips saved!');
