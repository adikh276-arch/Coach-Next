const fs = require('fs');
const bg = JSON.parse(fs.readFileSync('Coach-Next/src/app/coaching_areas/_src/i18n/locales/bg.json', 'utf8'));

const keys = [
  "Success Planner", "Eliminate Delaying", "Improvement Canvas", "SWOT Analysis", "Not To-Do List", "GROW"
];

for (const k of keys) {
  console.log(`${k} ->`, bg.exercises[k]);
}
