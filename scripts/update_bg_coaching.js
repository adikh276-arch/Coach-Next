const fs = require('fs');
const path = require('path');

const base = path.resolve(__dirname, '..');
const bgPath = path.join(base, 'src/app/coaching_areas/_src/i18n/locales/bg.json');
const bg = JSON.parse(fs.readFileSync(bgPath, 'utf8'));

// Exact Bulgarian mappings for all 16 coaching areas
const allCoachingAreasBg = {
  career: { name: "Кариера" },
  executive: { name: "Висш мениджмънт" },
  wellness: { name: "Уелнес" },
  leadership: { name: "Лидерство" },
  finance: { name: "Финанси" },
  performance: { name: "Ефективност" },
  mindset: { name: "Нагласа на ума" },
  spiritual: { name: "Духовност" },
  "mental-health": { name: "Психично здраве" },
  transform: { name: "Трансформация" },
  communicate: { name: "Комуникация" },
  organization: { name: "Организация" },
  creativity: { name: "Творчество" },
  employee: { name: "Служители" },
  corporate: { name: "Корпоративно развитие" },
  confidence: { name: "Увереност" },
  // aliases just in case
  relationship: { name: "Взаимоотношения" },
  productivity: { name: "Продуктивност" },
  sales: { name: "Продажби" },
  business: { name: "Бизнес" },
  transition: { name: "Кариерен преход" }
};

bg.coaching = allCoachingAreasBg;

fs.writeFileSync(bgPath, JSON.stringify(bg, null, 2), 'utf8');
console.log('Updated bg.coaching successfully with all 16 areas!');
