import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read = file => fs.readFileSync(new URL(file, import.meta.url), 'utf8');
const html = read('index.html'), demo = read('demo.html'), css = read('editorial.css'), js = read('script.js');
assert.equal((html.match(/<details>/g) || []).length, 4);
assert.ok(!html.includes('type="range"'), 'landing must not contain simulator');
assert.equal((demo.match(/type="range"/g) || []).length, 3);
for (const color of ['#101013','#17171B','#1F1F24','#F4F4F5','#A3A3AB','#2A2A30']) assert.ok(css.includes(color));
for (const page of [html,demo]) {
  assert.ok(!page.includes('data-placeholder'));
  const ids = [...page.matchAll(/id="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(ids.length,new Set(ids).size,'duplicate IDs');
  for(const [,href] of page.matchAll(/href="([^"]+)"/g)) {
    const [file,anchor] = href.split('#');
    const target = file ? read(file) : page;
    if(anchor) assert.ok(target.includes(`id="${anchor}"`),`missing ${href}`);
  }
}
const disclosures = [...html.matchAll(/class="nav-trigger"[^>]*aria-expanded="false" aria-controls="([^"]+)"/g)];
assert.deepEqual(disclosures.map(([, id]) => id), ['nav-protocol', 'nav-product', 'nav-resources']);
for (const [, id] of disclosures) assert.ok(html.includes(`id="${id}" inert`), `closed disclosure must be inert: ${id}`);
assert.equal((html.match(/class="nav-shell"/g) || []).length, 1);
const previewPaths = [...html.matchAll(/src="(assets\/nav\/[^"]+\.webp)"/g)].map(([, path]) => path);
assert.equal(previewPaths.length, 7);
assert.equal(new Set(previewPaths).size, 7);
for (const path of previewPaths) assert.ok(fs.existsSync(new URL(path, import.meta.url)), `missing preview: ${path}`);
const elements = new Map();
for(const [,id] of demo.matchAll(/id="([^"]+)"/g)) elements.set(id,{value:'',max:'',textContent:'',dataset:{state:'healthy'},style:{},addEventListener(){}});
elements.get('portfolio-value').value='10000';elements.get('borrow-amount').value='3000';elements.get('stress').value='15';
let source=js.replace('  function updateLoanDemo() {','  globalThis.updateLoanDemo = updateLoanDemo;\n  function updateLoanDemo() {');
const context={window:{matchMedia:()=>({matches:true})},document:{documentElement:{classList:{add(){}}},querySelectorAll:()=>[],querySelector:()=>null,getElementById:id=>elements.get(id)},console};
vm.createContext(context);vm.runInContext(source,context);
for(const [debt,decline,ratio,state] of [[3000,15,'35.3%','healthy'],[3000,60,'75.0%','warn'],[5000,60,'125.0%','risk']]){
 elements.get('borrow-amount').value=String(debt);elements.get('stress').value=String(decline);context.updateLoanDemo();
 assert.equal(elements.get('debt-ratio').textContent,ratio);assert.equal(elements.get('loan-status').dataset.state,state);
}
elements.get('portfolio-value').value='2000';context.updateLoanDemo();assert.equal(elements.get('borrow-amount').max,'1000');assert.equal(elements.get('borrow-amount').value,'1000');
assert.ok(css.includes('prefers-reduced-motion'));assert.ok(css.includes(':focus-visible'));
console.log('PASS: local links, FAQ, simulator isolation, palette, 3 regression examples, dynamic borrow clamp, accessibility hooks, navigation disclosures');
