/* Optional development check: requires jsdom@26; runtime itself has zero dependencies. */
const { JSDOM, VirtualConsole } = require('jsdom');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const checks = [];
const errors = [];
async function run() {
  const virtualConsole = new VirtualConsole(); virtualConsole.on('jsdomError', error => errors.push(String(error)));
  const dom = new JSDOM(fs.readFileSync(path.join(root, 'preview.html'), 'utf8'), {
    url: 'http://localhost/', runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole,
    beforeParse(window) { window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} }); }
  });
  const w = dom.window, d = w.document;
  await new Promise(resolve => d.addEventListener('DOMContentLoaded', resolve, { once: true }));
  const check = (name, operation) => { operation(); checks.push(name); };
  const press = (node, key, extra = {}) => node.dispatchEvent(new w.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...extra }));
  check('runtime initializes with 32 local icons and no script errors', () => { assert.equal(w.MobbinHTML.iconNames.length,32); assert.equal(errors.length,0); assert.ok(d.querySelector('[data-mb-icon="search"] svg')); });
  check('all IDs unique and tab / panel references valid', () => {
    const ids = [...d.querySelectorAll('[id]')].map(node => node.id); assert.equal(ids.length,new Set(ids).size);
    d.querySelectorAll('[role="tab"]').forEach(tab => { const panel = d.getElementById(tab.getAttribute('aria-controls')); assert.ok(panel); assert.equal(panel.getAttribute('aria-labelledby'),tab.id); });
  });
  check('button loading restores disabled / ARIA state and existing listeners', () => {
    const button = d.querySelector('#button button'); const content = button.firstElementChild; let count=0;
    content.addEventListener('click',()=>count++);
    w.MobbinHTML.setLoading(button,true,'正在提交'); w.MobbinHTML.setLoading(button,true);
    assert.equal(button.querySelectorAll('.mb-button__loading').length,1); assert.equal(button.disabled,true); assert.equal(button.getAttribute('aria-busy'),'true');
    w.MobbinHTML.setLoading(button,false); assert.equal(button.disabled,false); assert.equal(button.getAttribute('aria-label'),null); assert.equal(button.firstElementChild,content); content.click(); assert.equal(count,1);
    button.disabled=true; w.MobbinHTML.setLoading(button,true); w.MobbinHTML.setLoading(button,false); assert.equal(button.disabled,true);
  });
  const search = d.getElementById('sample-search'), input=search.querySelector('input');
  check('clear fires input and restores focus', () => {
    input.value='card'; input.dispatchEvent(new w.Event('input',{bubbles:true})); const clear=search.querySelector('[data-mb-clear]'); assert.equal(clear.hidden,false);
    let count=0; input.addEventListener('input',()=>count++); clear.click(); assert.equal(input.value,''); assert.equal(count,1); assert.equal(d.activeElement,input); assert.equal(clear.hidden,true);
  });
  check('reinitialization does not duplicate Enter handlers; IME and loading block submission', () => {
    let count=0; search.addEventListener('mb:search',()=>count++); w.MobbinHTML.init(); w.MobbinHTML.init(search); input.value='check'; press(input,'Enter'); assert.equal(count,1);
    press(input,'Enter',{isComposing:true}); assert.equal(count,1); w.MobbinHTML.setSearchState(search,{loading:true}); press(input,'Enter'); assert.equal(count,1); w.MobbinHTML.setSearchState(search,{loading:false});
  });
  check('search errors keep external descriptions and expose correct state', () => {
    input.setAttribute('aria-describedby',input.getAttribute('aria-describedby')+' external-help'); w.MobbinHTML.setSearchState(search,{error:'请重试',disabled:true});
    assert.equal(input.disabled,true); assert.equal(input.getAttribute('aria-invalid'),'true'); assert.ok(input.getAttribute('aria-describedby').includes('external-help')); assert.equal(search.querySelector('[data-mb-search-message]').getAttribute('role'),'alert');
    w.MobbinHTML.setSearchState(search,{error:'',disabled:false,hint:'搜索提示'}); assert.equal(input.getAttribute('aria-invalid'),'false'); assert.equal(search.querySelector('[data-mb-search-message]').textContent,'搜索提示');
  });
  check('Tabs End wraps to last enabled trigger; manual arrows only move focus', () => {
    const tabs=d.getElementById('sample-tabs'), all=tabs.querySelector('[data-mb-tab="all"]'), saved=tabs.querySelector('[data-mb-tab="saved"]'); all.focus(); press(all,'End'); assert.equal(saved.getAttribute('aria-selected'),'true'); assert.equal(d.activeElement,saved);
    tabs.dataset.mbActivation='manual'; press(saved,'ArrowLeft'); assert.equal(d.activeElement,all); assert.equal(saved.getAttribute('aria-selected'),'true'); all.click(); assert.equal(all.getAttribute('aria-selected'),'true'); w.MobbinHTML.selectTab(tabs,'saved'); assert.equal(saved.getAttribute('aria-selected'),'true');
  });
  check('mobile menu Escape closes and restores focus', () => {
    const header=d.querySelector('[data-mb-header]'), toggle=header.querySelector('[data-mb-menu-toggle]'); toggle.click(); assert.equal(toggle.getAttribute('aria-expanded'),'true'); header.querySelector('nav a').focus(); press(header,'Escape'); assert.equal(toggle.getAttribute('aria-expanded'),'false'); assert.equal(d.activeElement,toggle);
  });
  check('badge dismissal is cancellable and focuses the following control', () => {
    const dismiss=d.querySelector('[data-mb-dismiss]'), badge=dismiss.closest('.mb-badge'), next=badge.nextElementSibling; badge.addEventListener('mb:beforedismiss',event=>event.preventDefault(),{once:true}); dismiss.click(); assert.equal(badge.isConnected,true); dismiss.click(); assert.equal(badge.isConnected,false); assert.equal(d.activeElement,next);
  });
  check('unmarked legacy elements and existing handlers remain intact', () => {
    const button=d.createElement('button'); button.id='legacy-save'; button.className='legacy-class'; button.textContent='原业务保存'; let clicked=0; button.onclick=()=>clicked++; d.body.append(button); w.MobbinHTML.init(d.body); button.click(); assert.equal(clicked,1); assert.equal(button.className,'legacy-class'); assert.equal(button.textContent,'原业务保存'); assert.equal(button.id,'legacy-save');
  });
  check('offline reference embeds CSS / runtime / tokens / snippets / prompt / design without remote assets', () => {
    for (const id of ['mb-kit-css','mb-kit-runtime','mb-kit-tokens','mb-kit-snippets','mb-kit-prompt','mb-kit-design']) assert.ok(d.getElementById(id)?.textContent.length);
    assert.equal(Object.keys(JSON.parse(d.getElementById('mb-kit-snippets').textContent)).length,7); assert.equal(d.querySelectorAll('script[src],link[rel="stylesheet"],img[src^="http"]').length,0);
  });
  dom.window.close();
  console.log(JSON.stringify({passed:checks.length,checks,errors},null,2));
}
run().catch(error=>{console.error(error);process.exitCode=1;});
