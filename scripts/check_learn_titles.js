const fs = require('fs');

const bg = JSON.parse(fs.readFileSync('Coach-Next/src/app/coaching_areas/_src/i18n/locales/bg.json', 'utf8'));

// Check learn titles
console.log('=== Checking Learn titles in bg.json ===');
for (const [area, list] of Object.entries(bg.learn || {})) {
  console.log(`Area: ${area} -> ${list.map(x => x.title).join(', ')}`);
}
