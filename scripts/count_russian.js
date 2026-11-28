const fs = require('fs');

const bg = JSON.parse(fs.readFileSync('Coach-Next/src/app/coaching_areas/_src/i18n/locales/bg.json', 'utf8'));

// Cyrillic letters specific to Russian and not present in standard Bulgarian:
// 'ы', 'э', 'ё'
// Words typical of Russian: "не", "в", "и", "на", "с", "что", "как", "это", "для", "быть" (wait, many words overlap, but "ы", "э", "ё", "Коучинг для", "Возможности не возникают сами по себе" are distinct)

function countRussianIndicators(str) {
  if (typeof str !== 'string') return 0;
  let matches = str.match(/[ыэёЫЭЁ]|(не возникают)|(сами по себе)|(Поставьте)|(Определите)|(разбейте)|(навыков)|(человек может)|(добиться успеха)|(практически во всем)|(Никто не сможет)|(Начните с того)|(что необходимо)/gi);
  return matches ? matches.length : 0;
}

let ruCount = 0;
function scan(obj, path = '') {
  if (typeof obj === 'string') {
    const c = countRussianIndicators(obj);
    if (c > 0) {
      ruCount++;
      if (ruCount <= 20) {
        console.log(`Russian at ${path}: "${obj.slice(0, 70)}..."`);
      }
    }
  } else if (Array.isArray(obj)) {
    obj.forEach((item, idx) => scan(item, `${path}[${idx}]`));
  } else if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      scan(v, `${path}.${k}`);
    }
  }
}

scan(bg);
console.log(`\nTotal fields with Russian indicators in bg.json: ${ruCount}`);
