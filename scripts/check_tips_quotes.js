const fs = require('fs');

const bg = JSON.parse(fs.readFileSync('Coach-Next/src/app/coaching_areas/_src/i18n/locales/bg.json', 'utf8'));

// Check tips
console.log('=== Career Tips in bg.json ===');
console.log(bg.resources.career.tips);

console.log('=== Performance Tips in bg.json ===');
console.log(bg.resources.performance.tips);

console.log('=== Career Quotes in bg.json ===');
console.log(bg.resources.career.quotes);
