const fs = require('fs');
const bg = JSON.parse(fs.readFileSync('Coach-Next/src/app/coaching_areas/_src/i18n/locales/bg.json', 'utf8'));

console.log('bg.exercises[planner]:', bg.exercises['planner']);
console.log('bg.exercises[procrastinating]:', bg.exercises['procrastinating']);
console.log('bg.exercises[Success Planner]:', bg.exercises['Success Planner']);
console.log('bg.exercises[Eliminate Delaying]:', bg.exercises['Eliminate Delaying']);
console.log('bg.exercises[unstick-yourself]:', bg.exercises['unstick-yourself'] ? bg.exercises['unstick-yourself'].title : undefined);
console.log('bg.exercises[love-your-weaknesses]:', bg.exercises['love-your-weaknesses'] ? bg.exercises['love-your-weaknesses'].title : undefined);

console.log('\n--- Missing Coaching Names in Bulgarian ---');
for (const [k, v] of Object.entries(bg.coaching || {})) {
  console.log(`${k}: "${v.name}"`);
}
