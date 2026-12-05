/* Shared list pieces (Can, 4 Dec 2026: the solo queue lists work the same as the competitive lists, one version of the code).
   Used by the competitive lists (app/src.html) and the solo queue lists (app/shared/soloq-tracker.js):
     photo(url, size, cls)    player photo from a Leaguepedia address (tools/player_photos.py); nothing when there is none
     photoUrl(key)            the address for a player key from window.FLEXPICK_PHOTOS (players), or a team logo address (teams)
     quickBar(presets)        "Quick lists" buttons: presets [{label, title, on, ok}] (on / ok are values or functions)
     chipBar(chips)           "Active" filter chips with x, and "Clear all filters": chips [{label, filter}] (filter 0 = a view, not a filter)
     statOptions(cols)        <option> markup for "Sort by stat", grouped: cols [[id, label, direction, decimals, group]]
     spread(values)           spread (standard deviation) of a list of numbers, 1 when it cannot be told
     mix(zs)                  the stat mix: mean of the per-stat scores, null when one is missing
     STAT_MAX                 how many stats can be picked at once
   Styles: app/shared/list-kit.css. Display only: no rating, list or formula lives here. */
(function(){
  'use strict';
  if(window.FlexpickListKit)return;
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const val=f=>typeof f==='function'?f():f;
  // Leaguepedia's placeholder pictures (300 x 171 and 240 x 137) are removed once loaded, as on the competitive card
  function photo(url,size,cls){
    return url?`<img class="ph ${cls||''}" src="${esc(url)}" alt="" width="${size}" height="${size}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()" onload="const w=this.naturalWidth,h=this.naturalHeight;if((w===300&&h===171)||(w===240&&h===137))this.remove()">`:'';
  }
  function photoUrl(key,kind='players'){const P=window.FLEXPICK_PHOTOS;const u=key&&P&&P[kind]&&P[kind][key];return typeof u==='string'&&u.startsWith('https://')?u:'';}
  function quickBar(presets){
    return '<span class="lq-lab">Quick lists</span>'+presets.map((x,i)=>val(x.ok)===false?'':`<button type="button" class="lq-preset" data-preset="${i}" aria-pressed="${!!val(x.on)}" title="${esc(x.title)}">${esc(x.label)}</button>`).join('');
  }
  function chipBar(C){
    return !C.length?'':'<span class="lq-lab">Active</span>'+C.map((x,i)=>`<button type="button" class="fchip${x.filter?'':' fchip-view'}" data-chip="${i}" aria-label="Remove filter: ${esc(x.label)}">${esc(x.label)}<span aria-hidden="true"> ×</span></button>`).join('')+(C.some(x=>x.filter)?'<button type="button" class="fchip-all" data-chip="all">Clear all filters</button>':'');
  }
  function statOptions(cols,empty='No stat'){
    const groups=[];
    cols.forEach(c=>{const g=c[4]||'Other';let G=groups.find(x=>x[0]===g);if(!G)groups.push(G=[g,[]]);G[1].push(c);});
    return (empty?`<option value="">${esc(empty)}</option>`:'')+groups.map(([g,cs])=>`<optgroup label="${esc(g)}">${cs.map(c=>`<option value="${esc(c[0])}">${esc(c[1])}</option>`).join('')}</optgroup>`).join('');
  }
  function spread(xs){
    xs=xs.filter(v=>v!=null&&Number.isFinite(v));const mu=xs.reduce((s,v)=>s+v,0)/(xs.length||1);
    return Math.sqrt(xs.reduce((s,v)=>s+(v-mu)**2,0)/Math.max(1,xs.length-1))||1;
  }
  const mix=zs=>zs.some(v=>v==null)?null:zs.reduce((s,v)=>s+v,0)/zs.length;
  window.FlexpickListKit={photo,photoUrl,quickBar,chipBar,statOptions,spread,mix,STAT_MAX:6,esc};
})();
