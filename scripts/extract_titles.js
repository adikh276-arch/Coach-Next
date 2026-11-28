const fs = require('fs');
const path = require('path');

const base = path.resolve(__dirname, '..');
const content = fs.readFileSync(path.join(base, 'src/app/coaching_areas/_src/data/coachingAreas.ts'), 'utf8');

const areaBlocks = content.split(/id:\s*["']/);
areaBlocks.shift(); // remove header before first area

const exerciseTitles = new Set();
const learnTitles = new Set();

areaBlocks.forEach(block => {
  const exMatch = block.match(/exercises:\s*\[([\s\S]*?)\]/);
  if (exMatch) {
    const titles = exMatch[1].match(/title:\s*["']([^"']+)["']/g) || [];
    titles.forEach(t => exerciseTitles.add(t.replace(/title:\s*["']|["']/g, '')));
  }
  const learnMatch = block.match(/learn:\s*\[([\s\S]*?)\]/);
  if (learnMatch) {
    const titles = learnMatch[1].match(/title:\s*["']([^"']+)["']/g) || [];
    titles.forEach(t => learnTitles.add(t.replace(/title:\s*["']|["']/g, '')));
  }
});

console.log('All unique exercise titles:', Array.from(exerciseTitles));
console.log('All unique learn titles:', Array.from(learnTitles));
