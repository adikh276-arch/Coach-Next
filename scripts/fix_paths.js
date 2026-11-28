const fs = require('fs');
const path = require('path');

const base = path.resolve(__dirname, '..');

const scripts = ['gen_bg_integration.js', 'gen_bg_goal.js', 'gen_bg_confidence.js', 'gen_bg_focus.js'];
scripts.forEach(s => {
  const p = path.join(__dirname, s);
  let c = fs.readFileSync(p, 'utf8');
  c = c.replace(/path\.resolve\(__dirname,\s*['"]Coach-Next\//g, "path.resolve(__dirname, '../");
  fs.writeFileSync(p, c, 'utf8');
});
console.log('Fixed script paths successfully');
