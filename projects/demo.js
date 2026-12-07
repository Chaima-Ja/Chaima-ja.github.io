// Shared wiring for the project demo pages: scenario picker, window tabs, paced reveals.
// Each page defines its own data and a run(i, stale) function; demos are scripted, not live.
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = ms => new Promise(r => setTimeout(r, reduced ? 0 : ms));

function tabs(win) {
  const btns = win.querySelectorAll('[data-tab]');
  btns.forEach(b => b.onclick = () => {
    btns.forEach(x => x.setAttribute('aria-selected', x === b));
    win.querySelectorAll('[data-pane]').forEach(p => p.hidden = p.dataset.pane !== b.dataset.tab);
  });
}

// run(i, stale): stale() turns true once another scenario is picked, so a running animation can stop.
function scenarios(el, names, run) {
  let token = 0;
  el.innerHTML = names.map((n, i) => `<button type="button" data-i="${i}">${n}</button>`).join('');
  const pick = i => {
    el.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.i === i)));
    const t = ++token;
    run(i, () => t !== token);
  };
  el.onclick = e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); };
  pick(0);
}

tabs(document.querySelector('.win'));
