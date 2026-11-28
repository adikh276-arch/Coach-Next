const fs = require('fs');

const bg = JSON.parse(fs.readFileSync('Coach-Next/src/app/coaching_areas/_src/i18n/locales/bg.json', 'utf8'));

// Detect Russian characters: Russian unique letters are:
// ы, э, ё, ъ (used in ru, rare/not used in bg except ъ which IS used in bg),
// Russian words: "как", "это", "для", "или", "быть", "что", "коучинг для", "работой", "жизнью", "совершенство"
// Let's check resources across all areas
console.log('=== Checking resources in bg.json ===');
for (const [area, res] of Object.entries(bg.resources)) {
  if (['tips', 'quotes', 'ebooks'].includes(area)) continue;
  console.log(`Area: ${area}`);
  if (res.ebooks && res.ebooks.length) {
    console.log(`  ebooks[0]:`, res.ebooks[0]);
  }
}
