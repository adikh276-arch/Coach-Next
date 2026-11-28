const fs = require('fs');

const bg = JSON.parse(fs.readFileSync('Coach-Next/src/app/coaching_areas/_src/i18n/locales/bg.json', 'utf8'));
const en = JSON.parse(fs.readFileSync('Coach-Next/src/app/coaching_areas/_src/i18n/locales/en.json', 'utf8'));

// Check cyrillic vs non-cyrillic in bg.coaching
console.log('=== bg.coaching ===');
console.log(bg.coaching);

// Check if any english exists in bg.common
console.log('=== bg.common.tips / quotes / ebooks ===');
console.log(bg.common.tips);
console.log(bg.common.quotes);
console.log(bg.common.ebooks);
console.log('common.by:', bg.common.by);
console.log('common.readNow:', bg.common.readNow);

// Check resources in bg
console.log('=== bg.resources areas ===');
console.log(Object.keys(bg.resources || {}));
