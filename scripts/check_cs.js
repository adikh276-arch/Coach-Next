const fs = require('fs');
const cs = JSON.parse(fs.readFileSync('Coach-Next/src/app/coaching_areas/_src/i18n/locales/cs.json', 'utf8'));

console.log('cs.coaching.performance:', cs.coaching && cs.coaching.performance);
console.log('cs.coaching.career:', cs.coaching && cs.coaching.career);
console.log('cs.exercises:', cs.exercises ? Object.keys(cs.exercises).slice(0, 10) : 'none');
if (cs.exercises) {
  for (const [k, v] of Object.entries(cs.exercises)) {
    if (JSON.stringify(v).includes('Plátno') || JSON.stringify(v).includes('Teď se odlepte')) {
      console.log('Found exercise in cs:', k, v);
    }
  }
}
