const fs = require('fs');

const bg = JSON.parse(fs.readFileSync('Coach-Next/src/app/coaching_areas/_src/i18n/locales/bg.json', 'utf8'));

console.log('=== SWOT Analysis in bg.json ===');
console.log('Key "swot-analysis":', JSON.stringify(bg.exercises['swot-analysis'], null, 2));
console.log('Key "SWOT Analysis":', JSON.stringify(bg.exercises['SWOT Analysis'], null, 2));

console.log('\n=== GROW in bg.json ===');
console.log('Key "grow":', JSON.stringify(bg.exercises['grow'], null, 2));
console.log('Key "GROW":', JSON.stringify(bg.exercises['GROW'], null, 2));
