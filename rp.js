// ---------- Rapports en version appli (v4.18)
var RP_CSS = '.rp{--rbg:#F3EDE2}.rp .rc2{background:#FFFDF8;border:1px solid #E2D6C2;border-radius:14px;padding:14px;margin-bottom:12px}.rp h3{font-size:12.5px;margin:0 0 10px;color:#8A6440;text-transform:uppercase;letter-spacing:.07em}' +
  '.rp-pill{display:inline-block;border-radius:999px;padding:3px 10px;font-size:13px;font-weight:600;white-space:nowrap}.rp-ok{background:#E3F1E4;color:#2E7D32}.rp-wa{background:#FBEBCF;color:#B26A00}.rp-ko{background:#F9DEDE;color:#C62828}' +
  '.rp-hero{display:flex;gap:14px;align-items:center}.rp-ring{flex:none;width:104px;height:104px;position:relative}.rp-ring svg{width:100%;height:100%;transform:rotate(-90deg)}.rp-ring .c{position:absolute;inset:0;display:grid;place-items:center;text-align:center;line-height:1.1}.rp-ring b{font-size:19px;font-variant-numeric:tabular-nums}.rp-ring small{font-size:11px;color:#7A6A58}' +
  '.rp-sc{position:relative;height:8px;border-radius:5px;background:#E2D6C2;margin-top:16px}.rp-sc i{position:absolute;top:-5px;width:4px;height:18px;border-radius:2px;background:#2B2118;box-shadow:0 0 0 2px #FFFDF8}.rp-sl{display:flex;justify-content:space-between;font-size:11.5px;color:#7A6A58;margin-top:6px}' +
  '.rp-tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px}.rp-tile{background:#F1E4CE;border-radius:12px;padding:10px 12px}.rp-tile span{display:block;font-size:12px;color:#7A6A58}.rp-tile b{font-size:17px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}' +
  '.rp-alert{display:flex;gap:12px;border:2px solid #C62828;background:#F9DEDE;border-radius:14px;padding:14px;margin-bottom:12px;color:#2B2118}.rp-alert b{display:block;color:#C62828}.rp-alert p{margin:3px 0 8px;font-size:14px}.rp-go{border:0;background:#C62828;color:#fff;border-radius:9px;padding:8px 13px;font:inherit;font-weight:600;cursor:pointer}' +
  '.rp-dot{flex:none;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:13px}.rp-dok{background:#E3F1E4;color:#2E7D32}.rp-dko{background:#C62828;color:#fff}' +
  '.rp-tabs{display:flex;gap:6px;overflow-x:auto;margin:0 0 12px;padding-bottom:2px}.rp-tabs button{flex:none;border:1px solid #E2D6C2;background:#FFFDF8;color:#2B2118;border-radius:999px;padding:8px 14px;font:inherit;font-size:14px;cursor:pointer;width:auto}.rp-tabs button.on{background:#8A6440;color:#fff;border-color:#8A6440}.rp-tabs .n{font-size:11px;background:#C62828;color:#fff;border-radius:999px;padding:0 6px;margin-left:4px}' +
  '.rp-row{display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-bottom:1px solid #E2D6C2;font-variant-numeric:tabular-nums}.rp-row:last-child{border:0}.rp-row span{color:#7A6A58}.rp-row b{font-weight:600;text-align:right;overflow-wrap:anywhere}.rp-row.bad span,.rp-row.bad b{color:#C62828}' +
  '.rp-cardh{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px}.rp-cardh h3{margin:0}.rp-prog{height:8px;border-radius:5px;background:#E2D6C2;overflow:hidden;margin:6px 0}.rp-prog i{display:block;height:100%;background:#2E7D32}' +
  '.rp-bar{display:flex;align-items:center;gap:8px;font-size:12px;color:#7A6A58;margin-top:4px}.rp-bar u{text-decoration:none;width:62px;flex:none}.rp-bar i{display:block;height:10px;border-radius:5px;background:#8A6440}.rp-bar i.t{background:#C9A275}.rp-bar i.bad{background:#C62828}.rp-bar em{font-style:normal;color:#2B2118;font-size:13px}' +
  '.rp-stk{display:flex;height:12px;border-radius:6px;overflow:hidden;margin-top:8px}.rp-leg{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;color:#7A6A58;margin-top:6px}' +
  '.rp-ck{display:flex;gap:10px;padding:9px 0;border-bottom:1px solid #E2D6C2}.rp-ck:last-child{border:0}.rp-ck small{display:block;color:#7A6A58;font-size:13px}.rp-ck.ko{background:#F9DEDE;margin:0 -14px;padding:9px 14px}.rp-grp{font-size:12px;color:#7A6A58;text-transform:uppercase;letter-spacing:.06em;margin:10px 0 0}' +
  '.rp-it{padding:10px 0;border-bottom:1px solid #E2D6C2}.rp-it:last-child{border:0}.rp-it .t{display:flex;justify-content:space-between;gap:10px;font-weight:600}.rp-it small{display:block;color:#7A6A58;font-size:13px;margin-top:2px}' +
  '.rp-btn{display:block;text-align:center;border:1px solid #8A6440;color:#8A6440;border-radius:12px;padding:12px;font-weight:600;background:transparent;font:inherit;width:100%;cursor:pointer;margin:6px 0 12px}';
function rpCss() { if ($('rpcss')) return; var s = document.createElement('style'); s.id = 'rpcss'; s.textContent = RP_CSS; document.head.appendChild(s); }
function rpN(v) { var n = Number(v); return isFinite(n) ? n : 0; }
function rpR(v) { return Math.round(v * 100) / 100; }
function rpCls(st) { return st === 'Rouge' ? 'ko' : (st === 'Orange' ? 'wa' : 'ok'); }
function rpTxt(st) { return st === 'Rouge' ? 'À vérifier' : (st === 'Orange' ? 'À surveiller' : 'Dans la tolérance'); }
function rpRowH(l, v, bad) { return '<div class="rp-row' + (bad ? ' bad' : '') + '"><span>' + esc(l) + '</span><b>' + v + '</b></div>'; }
function rpTile(l, v) { return '<div class="rp-tile"><span>' + esc(l) + '</span><b>' + v + '</b></div>'; }
function rpTab(id) {
  var bs = document.querySelectorAll('.rp-tabs button');
  for (var i = 0; i < bs.length; i++) bs[i].className = bs[i].getAttribute('data-t') === id ? 'on' : '';
  var ss = document.querySelectorAll('.rp-sec');
  for (var j = 0; j < ss.length; j++) ss[j].hidden = ss[j].id !== 'rps_' + id;
}
function rpTabs(list) { return '<div class="rp-tabs">' + list.map(function (t, i) { return '<button type="button" data-t="' + t[0] + '" class="' + (i ? '' : 'on') + '" onclick="rpTab(\'' + t[0] + '\')">' + esc(t[1]) + (t[2] ? '<span class="n">' + t[2] + '</span>' : '') + '</button>'; }).join('') + '</div>'; }
function rpSec(id, html, first) { return '<div class="rp-sec" id="rps_' + id + '"' + (first ? '' : ' hidden') + '>' + html + '</div>'; }
function rpCmp(label, sub, a, b, la, lb) {
  var mx = Math.max(Math.abs(a), Math.abs(b), 0.01), bad = Math.abs(a - b) > 0.005;
  return '<div style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;gap:8px"><div>' + esc(label) + (sub ? '<small style="display:block;color:#7A6A58;font-size:12px">' + esc(sub) + '</small>' : '') + '</div><b style="white-space:nowrap;color:' + (bad ? '#C62828' : 'inherit') + '">' + (bad ? (a - b > 0 ? '+' : '−') + eur(Math.abs(rpR(a - b))) : eur(a)) + '</b></div>' +
    '<div class="rp-bar"><u>' + esc(la || 'Rapport') + '</u><i style="width:' + Math.max(2, Math.abs(a) / mx * 62) + '%"></i><em>' + eur(a) + '</em></div><div class="rp-bar"><u>' + esc(lb || 'Tickets X') + '</u><i class="t' + (bad ? ' bad' : '') + '" style="width:' + Math.max(2, Math.abs(b) / mx * 62) + '%"></i><em>' + eur(b) + '</em></div></div>';
}
function rpChecks(L, g) {
  var c = [];
  L.forEach(function (l) {
    var n = l[7], tpe = rpR(rpN(l[20]) + rpN(l[22])), nt = rpN(l[21]) + rpN(l[23]);
    c.push({t: 'c', grp: 'Carte et caisses', l: n + ' : carte du ticket = tickets du TPE', s: eur(rpN(l[10])) + ' contre ' + eur(tpe), ok: Math.abs(rpN(l[10]) - tpe) <= 0.005});
    c.push({t: 'c', grp: 'Carte et caisses', l: n + ' : nombre de paiements carte', s: rpN(l[11]) + ' contre ' + nt, ok: rpN(l[11]) === nt});
    c.push({t: 'c', grp: 'Carte et caisses', l: n + ' : espèces + carte = total du tiroir', s: eur(rpR(rpN(l[9]) + rpN(l[10]))) + ' contre ' + eur(rpN(l[12])), ok: Math.abs(rpN(l[9]) + rpN(l[10]) - rpN(l[12])) <= 0.005});
    c.push({t: 'c', grp: 'Cash back', l: n + ' : retrait = dépôt cash back', s: eur(rpN(l[15])) + ' contre ' + eur(rpN(l[16])), ok: Math.abs(rpN(l[15]) - rpN(l[16])) <= 0.005});
  });
  if (g) [['Jeux : lots payés = remboursements jeux', g.lots, g.cJeux, 'Jeux et loto'], ['Loto : paiements − annulations = remboursements loto', g.net, g.cLoto, 'Jeux et loto'], ['Nickel : dépôts cash', g.dep, g.cDnk, 'Nickel'], ['Nickel : retraits cash', g.ret, g.cRnk, 'Nickel']].forEach(function (q) {
    if (q[1] === undefined || q[1] === null) return;
    c.push({t: 'j', grp: q[3], l: q[0], s: eur(rpN(q[1])) + ' contre ' + eur(rpN(q[2])), ok: Math.abs(rpN(q[1]) - rpN(q[2])) <= 0.005});
  });
  return c;
}
function rpCloture(d, x) {
  var L = d.lignes || [], g = d.glob || null, ecT = rpR(L.reduce(function (a, l) { return a + rpN(l[28]); }, 0)), st = x.st || 'Vert';
  var ck = rpChecks(L, g), ko = ck.filter(function (c) { return !c.ok; }), okN = ck.length - ko.length;
  var al = (d.alertes || []).map(function (a) { return typeof a === 'string' ? a : JSON.stringify(a); });
  var cb = L.reduce(function (a, l) { return a + rpN(l[10]); }, 0), comp = L.reduce(function (a, l) { return a + rpN(l[27]); }, 0), fond = L.reduce(function (a, l) { return a + rpN(l[8]); }, 0);
  var clo = /Clôture/.test(x.t), nbP = (d.photos || []).length;
  var h = '<div class="rp"><div class="rc2"><div class="rp-hero"><div class="rp-ring"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15.5" fill="none" stroke="#E2D6C2" stroke-width="4"/><circle cx="18" cy="18" r="15.5" fill="none" stroke="' + (st === 'Rouge' ? '#C62828' : (st === 'Orange' ? '#B26A00' : '#2E7D32')) + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="97.4" stroke-dashoffset="' + (97.4 * (1 - (ck.length ? okN / ck.length : 1))).toFixed(1) + '"/></svg><div class="c"><div><b>' + (ecT > 0 ? '+' : '') + eur(ecT) + '</b><br><small>écart total</small></div></div></div>' +
    '<div><span class="rp-pill rp-' + rpCls(st) + '">' + rpTxt(st) + '</span><p style="margin:6px 0 0;font-size:14px;color:#7A6A58">' + okN + ' contrôle(s) croisé(s) sur ' + ck.length + ' réussi(s).</p></div></div>' +
    '<div class="rp-sc"><i style="left:calc(' + (50 + Math.max(-10, Math.min(10, ecT)) * 5) + '% - 2px)"></i></div><div class="rp-sl"><span>−10 €</span><span>0</span><span>+10 €</span></div>' +
    '<div class="rp-tiles">' + rpTile(clo ? 'Recette à sortir' : 'Total compté', eur(rpR(clo ? comp - fond : comp))) + rpTile('Ventes en carte', eur(rpR(cb))) + rpTile('Caisses', String(L.length)) + rpTile('Photos lues', String(nbP)) + '</div></div>';
  if (ko.length || al.length) h += '<div class="rp-alert"><span class="rp-dot rp-dko">!</span><div><b>' + (ko.length || al.length) + ' point(s) à corriger ou à expliquer</b><p>' + esc((ko[0] ? ko[0].l + ' : ' + ko[0].s : al[0])) + '</p>' + (ko.length ? '<button type="button" class="rp-go" onclick="rpTab(\'' + ko[0].t + '\')">Voir le détail</button>' : '') + '</div></div>';
  var nbKoJ = ko.filter(function (c) { return c.t === 'j'; }).length;
  h += rpTabs([['c', 'Caisses'], ['p', 'Paiements'], ['j', 'Jeux & Nickel', nbKoJ || ''], ['k', 'Contrôles', ko.length || '']]);
  var c1 = L.map(function (l) {
    var att = rpN(l[26]), cp = rpN(l[27]), pc = att > 0 ? Math.min(100, Math.round(cp / att * 100)) : 100;
    return '<div class="rc2"><div class="rp-cardh"><h3>' + esc(l[7]) + '</h3><span class="rp-pill rp-' + rpCls(String(l[29])) + '">' + (rpN(l[28]) > 0 ? '+' : '') + eur(rpN(l[28])) + '</span></div>' + rpRowH(d.attLabel || 'À trouver', eur(att)) + '<div class="rp-prog"><i style="width:' + pc + '%"></i></div>' + rpRowH('Compté', eur(cp)) + rpRowH('Espèces du ticket X', eur(rpN(l[9]))) + rpRowH('Carte bancaire', eur(rpN(l[10]))) +
      (rpN(l[13]) || rpN(l[14]) ? rpRowH('Remboursements jeux / loto', '−' + eur(rpN(l[13])) + ' / −' + eur(rpN(l[14]))) : '') + (rpN(l[15]) || rpN(l[16]) ? rpRowH('Cash back retrait / dépôt', eur(rpN(l[15])) + ' / ' + eur(rpN(l[16]))) : '') + (rpN(l[18]) || rpN(l[19]) ? rpRowH('Nickel dépôt / retrait', eur(rpN(l[18])) + ' / ' + eur(rpN(l[19]))) : '') + rpRowH('Fond de caisse', eur(rpN(l[8]))) + '</div>';
  }).join('') + (d.note ? '<p style="font-size:13px;color:#7A6A58">' + esc(d.note) + '</p>' : '');
  var p1 = L.map(function (l) {
    var tp = rpR(rpN(l[20]) + rpN(l[22])), tot = Math.max(tp, 0.01), bad = Math.abs(rpN(l[10]) - tp) > 0.005;
    return '<div class="rc2"><div class="rp-cardh"><h3>Carte · ' + esc(l[7]) + '</h3><span class="rp-pill rp-' + (bad ? 'ko' : 'ok') + '">' + (bad ? 'Écart' : 'Concordant') + '</span></div>' + rpCmp('Ticket X contre TPE', 'ligne carte bancaire', rpN(l[10]), tp, 'Ticket X', 'TPE') +
      '<div class="rp-stk"><i style="width:' + (rpN(l[20]) / tot * 100) + '%;background:#8A6440"></i><i style="width:' + (rpN(l[22]) / tot * 100) + '%;background:#C9A275"></i></div><div class="rp-leg"><span>Contact ' + eur(rpN(l[20])) + '</span><span>Sans contact ' + eur(rpN(l[22])) + '</span></div>' + rpRowH('Paiements', rpN(l[11]) + ' contre ' + (rpN(l[21]) + rpN(l[23])), rpN(l[11]) !== rpN(l[21]) + rpN(l[23])) + (rpN(l[24]) ? rpRowH('Remboursements TPE', eur(rpN(l[24]))) : '') + '</div>';
  }).join('');
  var j1 = g ? '<div class="rc2"><h3>FDJ</h3>' + rpCmp('Jeux', 'lots payés, rapport contre tickets X', rpN(g.lots), rpN(g.cJeux)) + rpCmp('Loto', 'paiements moins annulations', rpN(g.net), rpN(g.cLoto)) + '</div><div class="rc2"><h3>Nickel</h3>' + rpCmp('Dépôts cash', 'rapport contre tickets X', rpN(g.dep), rpN(g.cDnk)) + rpCmp('Retraits cash', 'rapport contre tickets X', rpN(g.ret), rpN(g.cRnk)) + '</div>' : '<div class="rc2">Pas de contrôle FDJ ou Nickel pour ce rapport.</div>';
  var k1 = '<div class="rc2"><h3>Contrôles croisés</h3>', gp = '';
  ck.forEach(function (c) { if (c.grp !== gp) { k1 += '<p class="rp-grp">' + esc(c.grp) + '</p>'; gp = c.grp; } k1 += '<div class="rp-ck' + (c.ok ? '' : ' ko') + '"><span class="rp-dot ' + (c.ok ? 'rp-dok' : 'rp-dko') + '">' + (c.ok ? '✓' : '✗') + '</span><div>' + esc(c.l) + '<small>' + esc(c.s) + '</small></div></div>'; });
  k1 += '</div>';
  if (al.length) k1 += '<div class="rc2"><h3>Alertes</h3>' + al.map(function (a) { return '<div class="rp-ck ko"><span class="rp-dot rp-dko">!</span><div>' + esc(a) + '</div></div>'; }).join('') + '</div>';
  k1 += '<div class="rc2"><h3>Informations</h3>' + (d.meta || []).map(function (m) { return rpRowH(m[0], esc(m[1])); }).join('') + rpRowH('Photos lues', String(nbP)) + '</div>';
  return h + rpSec('c', c1, 1) + rpSec('p', p1) + rpSec('j', j1) + rpSec('k', k1) + '</div>';
}
function rpSimple(d, x) {
  var st = x.st || '', rows = d.rows || [], en = d.entetes || [];
  var h = '<div class="rp"><div class="rc2"><div class="rp-cardh"><h3>' + esc(d.titre || x.t) + '</h3>' + (st ? '<span class="rp-pill rp-' + rpCls(st) + '">' + rpTxt(st) + '</span>' : '') + '</div><div class="rp-tiles" style="margin-top:0">' + (d.meta || []).map(function (m) { return rpTile(m[0], esc(m[1])); }).join('') + '</div></div>';
  if (d.texte && !rows.length) return h + '<div class="rc2"><h3>Résumé</h3><p style="margin:0;font-size:15px;line-height:1.45">' + esc(d.texte) + '</p></div></div>';
  if (!rows.length) return h + '<div class="rp-alert" style="background:#E3F1E4;border-color:#2E7D32"><span class="rp-dot rp-dok">✓</span><div><b style="color:#2E7D32">Aucun écart</b></div></div></div>';
  h += '<div class="rc2"><h3>' + rows.length + ' ligne(s) à vérifier</h3>' + rows.map(function (r) {
    return '<div class="rp-it"><div class="t"><span>' + esc(r[0]) + '</span>' + (r.length > 1 ? '<span>' + esc(r[r.length - 1]) + '</span>' : '') + '</div>' + (r.length > 2 ? '<small>' + r.slice(1, r.length - 1).map(function (c, i) { return esc(en[i + 1] || '') + ' ' + esc(c); }).join(' · ') + '</small>' : '') + '</div>';
  }).join('') + '</div>';
  return h + '</div>';
}
function rpStock(d, x) {
  var fam = (d.det && d.det.fam) || [], st = d.statut || x.st || '';
  var h = '<div class="rp"><div class="rc2"><div class="rp-hero"><div><span class="rp-pill rp-' + rpCls(st) + '">' + (st || '–') + '</span><p style="margin:8px 0 0;font-size:14px;color:#7A6A58">' + esc(d.etat || '') + (d.par ? ' par ' + esc(d.par) : '') + '</p></div><div style="margin-left:auto;text-align:right"><small style="color:#7A6A58">Impact (achat HT)</small><br><b style="font-size:24px">' + eur(rpN(d.impact)) + '</b></div></div><div class="rp-tiles">' + rpTile('Familles', esc(d.fams || '')) + rpTile('Références', String(d.nb || 0)) + '</div></div>';
  fam.forEach(function (f) {
    var L = f.lignes || [], pb = L.filter(function (l) { return rpN(l[3]) !== 0; }), ok = L.filter(function (l) { return rpN(l[3]) === 0 && (rpN(l[1]) > 0 || rpN(l[2]) > 0); }).length, m = f.meta || {};
    h += '<div class="rc2"><div class="rp-cardh"><h3>' + esc(f.nom) + '</h3><span class="rp-pill rp-' + (rpN(f.impact) < 0 ? 'ko' : (rpN(f.impact) > 0 ? 'wa' : 'ok')) + '">' + eur(rpN(f.impact)) + '</span></div><p style="font-size:13px;color:#7A6A58;margin:0 0 6px">' + [m.typ, m.cre, m.eff, m.dt ? 'compté le ' + m.dt + (m.h ? ' à ' + m.h : '') : ''].filter(Boolean).map(esc).join(' · ') + '</p>' +
      rpRowH('Références saisies', String(L.length)) + rpRowH('Avec écart', String(pb.length), pb.length > 0) + rpRowH('Conformes', String(ok)) +
      pb.map(function (l) { return '<div class="rp-it"><div class="t"><span>' + esc(l[0]) + '</span><span style="color:#C62828">' + (rpN(l[3]) > 0 ? '+' : '') + rpN(l[3]) + '</span></div><small>Strator ' + esc(l[1]) + ' · Compté ' + esc(l[2]) + (l[4] !== undefined ? ' · Impact ' + eur(rpN(l[4])) : '') + '</small></div>'; }).join('') + '</div>';
  });
  return h + '</div>';
}
function rpRender(r, x) {
  rpCss(); window.RPX = x;
  var d = r.d || {}, body;
  try { body = r.src === 'stock' ? rpStock(d, x) : (d.lignes ? rpCloture(d, x) : rpSimple(d, x)); }
  catch (e) { return '<div class="msg" style="background:#f8d7da">Affichage impossible : ' + esc(e.message) + '</div>'; }
  return body + (x.pdf ? '<button type="button" class="rp-btn" onclick="this.style.display=\'none\';hiPdfLoad(RPX,\'rp_pdf\')">Voir le rapport d’origine (PDF)</button><div id="rp_pdf"></div>' : '');
}
