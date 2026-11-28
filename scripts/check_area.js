const fs = require('fs');
const areas = fs.readFileSync('Coach-Next/src/app/coaching_areas/_src/data/coachingAreas.ts', 'utf8');

function showArea(id) {
  const idx = areas.indexOf(`id: "${id}"`);
  if (idx !== -1) {
    console.log(`=== AREA: ${id} ===`);
    console.log(areas.slice(idx, idx + 1400));
  }
}

showArea('performance');
showArea('career');
