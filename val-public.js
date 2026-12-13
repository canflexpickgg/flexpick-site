/* /val/method/ charts (13 Dec 2026): role key areas, league ladder and rank ranges, drawn from window.VALSHOW,
   written by tools/val_public.py from site/val_showcase.json. Names never reach this file. */
(() => {
const M = window.VALSHOW; if (!M) return;
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const LBL = {firepower: 'Firepower', entrying: 'Entrying', trading: 'Trading', clutching: 'Clutching', sniping: 'Sniping', anchoring: 'Anchoring', support: 'Support', round_swing: 'Round swing'};
// The four areas each role leads with on the app's lists, profiles and compare.
const KEY = {duelist: ['firepower', 'entrying', 'trading', 'round_swing'], initiator: ['support', 'trading', 'entrying', 'round_swing'], controller: ['support', 'clutching', 'anchoring', 'round_swing'], sentinel: ['anchoring', 'clutching', 'sniping', 'trading']};
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const LET = 'ABCDEFGH';

function roles() {
  const box = $('roles'); if (!box) return;
  box.innerHTML = Object.keys(KEY).map(r => `<div class="vp-role"><h3>${cap(r)}</h3><div class="vp-rated">${M.role_n[r]} rated</div><ul>${KEY[r].map(k => `<li><i></i>${LBL[k]}</li>`).join('')}</ul></div>`).join('');
}
function ladder() {
  const box = $('ladder'); if (!box) return;
  box.innerHTML = M.ladder.map(l => `<div class="vp-lad${l.vct ? ' vp-vct' : ''}"><span>${esc(l.league)}</span><div class="vp-lt" role="img" aria-label="${esc(l.league)}"><i style="left:${l.lo}%;width:${(l.hi - l.lo).toFixed(1)}%"></i><b style="left:${l.at}%"></b></div></div>`).join('') +
    `<div class="vp-lad-ax"><span></span><div><span>Weaker league</span><span>Stronger league</span></div></div>`;
}
function ranges() {
  const box = $('ranges'); if (!box) return;
  const maxHi = Math.max(60, ...M.hero.map(p => +p.range.split('-')[1]));
  const ticks = [1, Math.round(maxHi / 3), Math.round(2 * maxHi / 3), maxHi];
  box.innerHTML = M.hero.map((p, i) => { const [lo, hi] = p.range.split('-').map(Number); return `<div class="vp-rg"><span><b>Player ${LET[i]}</b><small>Tier ${esc(p.tier)} · ${esc(p.league)}</small></span><div class="vp-track" role="img" aria-label="Rank range ${lo} to ${hi}"><i style="left:${((lo - 1) / (maxHi - 1) * 100).toFixed(2)}%;width:${Math.max(1.5, (hi - lo) / (maxHi - 1) * 100).toFixed(2)}%"></i></div><span class="vp-num">${lo}–${hi}</span></div>`; }).join('') +
    `<div class="vp-rg" style="padding-top:0"><span></span><div class="vp-axis">${ticks.map(t => `<span>${t}</span>`).join('')}</div><span></span></div>`;
}
roles(); ladder(); ranges();
})();
