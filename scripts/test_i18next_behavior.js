const i18next = require('i18next');
const fs = require('fs');

const bg = JSON.parse(fs.readFileSync('Coach-Next/src/app/coaching_areas/_src/i18n/locales/bg.json', 'utf8'));

i18next.init({
  lng: 'bg',
  resources: {
    bg: { translation: bg }
  }
});

const exTitle = "Success Planner";
const templateId = "Success Planner";

const res1 = i18next.t(`exercises.${templateId}.title`, {
  defaultValue: i18next.t(`exercises.${exTitle}`, { defaultValue: exTitle })
});

console.log('Result 1 (raw):', res1);
console.log('Type of res1:', typeof res1);

const res2 = i18next.t(`exercises.${templateId}.title`, {
  defaultValue: i18next.t(`exercises.${exTitle}.title`, { defaultValue: exTitle })
});

console.log('Result 2 (with .title):', res2);

const directTitle = i18next.t([
  `exercises.${templateId}.title`,
  `exercises.${exTitle}.title`,
  `exercises.${templateId}`,
  `exercises.${exTitle}`
], { defaultValue: exTitle });

console.log('Result 3 (array lookup):', directTitle);
