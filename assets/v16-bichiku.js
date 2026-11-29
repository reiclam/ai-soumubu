// Ported verbatim from the current live site (Muse Space v16, index.html inline scripts).
// Only adaptations: asset paths prefixed with ../../ for this page depth, and two
// guarded DOM appends (department links / gift shelf) that are no-ops where the
// elements exist. Affiliate URL construction is byte-identical to v16.
// Stockpile simulator + points room, verbatim from v16 script 2.
// The history UI lives on the catalog/ringi pages; records are still saved to the
// shared browser-local history, so renderHistory is a no-op shim on this page.
var byId = function(id){ return document.getElementById(id); };
var yen = function(n){ return new Intl.NumberFormat('ja-JP').format(Math.round(n)) + '円'; };
function giftCard(product, estimate){
  var card = document.createElement('article');
  card.className = 'product-card';
  if (product.image) {
    var image = document.createElement('img');
    image.src = product.image;
    image.alt = product.name + 'の仕上がり例';
    image.loading = 'lazy';
    card.append(image);
  }
  var name = document.createElement('h3');
  name.textContent = product.name;
  var shop = document.createElement('span');
  shop.textContent = product.shop;
  shop.className = 'muted';
  card.append(name, shop);
  if (estimate) {
    var cost = document.createElement('p');
    var pack = estimate.count.toLocaleString('ja-JP') + product.unit;
    var subtotal = estimate.total === null ? '要確認' : yen(estimate.total) + (product.variable ? '〜' : '');
    var setText = product.size > 1 ? '（' + estimate.sets + 'セット × ' + product.size + product.unit + '）' : '';
    cost.textContent = '購入合計 ' + pack + setText + ' ／ 商品代 ' + subtotal;
    if (estimate.state) {
      var badge = document.createElement('p');
      badge.className = 'muted';
      badge.textContent = estimate.state;
      card.append(badge);
    }
    card.append(cost);
  }
  if (product.note) {
    var note = document.createElement('p');
    note.className = 'muted';
    note.textContent = product.note;
    card.append(note);
  }
  var link = document.createElement('a');
  link.className = 'button';
  link.href = product.href;
  link.target = '_blank';
  link.rel = 'sponsored noopener noreferrer';
  link.textContent = '楽天市場で見る・注文する';
  link.setAttribute('aria-label', product.name + 'を楽天市場で見る・注文する（広告）');
  card.append(link);
  return card;
}
/* ===== Consultation history (browser-local storage only) ===== */
var HISTORY_KEY = 'reiclam-history-v1';
var openHistoryId = null;
function makeHistoryId(){ return 'h' + Date.now().toString(36) + Math.floor(Math.random() * 100000).toString(36); }
function loadHistory(){
  try {
    var raw = localStorage.getItem(HISTORY_KEY);
    var arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch(e) { return []; }
}
function saveHistory(list){
  try { localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 30))); } catch(e) {}
}
function addHistory(record){
  var list = loadHistory();
  list.unshift(record);
  saveHistory(list);
  renderHistory();
}
function removeHistory(id){
  saveHistory(loadHistory().filter(function(e){ return e.id !== id; }));
  renderHistory();
}
function historyDate(iso){
  var d = new Date(iso);
  return isNaN(d.getTime()) ? '' : d.toLocaleString('ja-JP', { year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}
function renderHistory(){} // shim: history UI is on the catalog/ringi pages
/* ===== Stockpile simulator (Tokyo ordinance guideline: 3 days per person) ===== */
var stockpileCoverage = [
  { basis: '1セット＝1人・3日分（保存水入り）として計算', persons: 1 },
  { basis: '1セット＝12食として、食料分のみ計算（飲料水は別途用意）', meals: 12 },
  { basis: '1セット＝1人・7日分として計算', persons: 1 },
  { basis: '1セット＝4人・3日分（保存水2L×2本入り）として計算', persons: 4 }
];
function renderStockpile(record){
  var form = byId('stockpile-form');
  var employees = form.elements.namedItem('employees');
  if (!employees.validity.valid || !(employees.valueAsNumber > 0)) return false;
  var base = Math.floor(employees.valueAsNumber);
  var guest = form.elements.namedItem('guest').checked;
  var people = guest ? Math.ceil(base * 1.1) : base;
  var needs = [
    ['飲料水', (people * 9).toLocaleString('ja-JP') + 'L', '1人 9L（1日3L × 3日分）'],
    ['食料', (people * 9).toLocaleString('ja-JP') + '食', '1人 9食（3食 × 3日分）'],
    ['毛布', people.toLocaleString('ja-JP') + '枚', '1人 1枚'],
    ['携帯トイレ', (people * 15).toLocaleString('ja-JP') + '個', '1人 15個（1日5回 × 3日分）']
  ];
  byId('stockpile-summary').textContent = '対象 ' + people.toLocaleString('ja-JP') + '人分（従業員 ' + base.toLocaleString('ja-JP') + '人'
    + (guest ? ' ＋ 来客・取引先分 ' + (people - base).toLocaleString('ja-JP') + '人' : '') + '）の必要量';
  var needsBox = byId('stockpile-needs');
  needsBox.replaceChildren.apply(needsBox, needs.map(function(n){
    var div = document.createElement('div');
    var span = document.createElement('span');
    span.textContent = n[0];
    var out = document.createElement('output');
    out.textContent = n[1];
    var p = document.createElement('p');
    p.className = 'muted';
    p.textContent = n[2];
    div.append(span, out, p);
    return div;
  }));
  var entry = categoryCatalog['防災用品'];
  var products = registeredProducts(entry[2], entry[0]);
  var computed = products.map(function(product, i){
    var cov = stockpileCoverage[i];
    var sets = cov.meals ? Math.ceil(people * 9 / cov.meals) : Math.ceil(people / cov.persons);
    var total = product.price === null ? null : sets * product.price;
    return { product: product, sets: sets, total: total, basis: cov.basis };
  });
  byId('stockpile-cards').replaceChildren.apply(byId('stockpile-cards'), computed.map(function(c){
    return giftCard(c.product, { count: c.sets, total: c.total, state: c.basis });
  }));
  byId('stockpile-result').hidden = false;
  var knownTotals = computed.filter(function(c){ return c.total !== null; }).map(function(c){ return c.total; });
  var stockMin = knownTotals.length ? Math.min.apply(null, knownTotals) : null;
  pointsState.stockpile = stockMin;
  updatePointsRoom();
  var stockPts = stockMin === null ? null : Math.floor(stockMin * 0.01);
  byId('stockpile-points').textContent = stockMin === null
    ? 'ポイント参考：候補の価格が未確認のため、ポイントは計算できません。'
    : 'ポイント参考（最も安い候補の場合）：基本付与1%で約 ' + stockPts.toLocaleString('ja-JP') + 'pt（1pt＝1円換算で約' + yen(stockPts) + '分）。ポイントを差し引いた実質負担の目安は約' + yen(stockMin - stockPts) + 'です。実際の付与は楽天の条件によります。';
  if (record) {
    addHistory({
      id: makeHistoryId(),
      type: 'stockpile',
      at: new Date().toISOString(),
      employees: base,
      guest: guest,
      people: people,
      needs: needs,
      totalMin: stockMin,
      items: computed.map(function(c){
        return { name: c.product.name, shop: c.product.shop, price: c.product.price, image: c.product.image || '', note: c.product.note || '', href: c.product.href, sets: c.sets, total: c.total, basis: c.basis };
      })
    });
  }
  return true;
}
byId('stockpile-form').addEventListener('submit', function(event){
  event.preventDefault();
  if (renderStockpile(true)) {
    // Helped event: one per explicit simulator run (live re-renders on
    // 'input' call renderStockpile(false) directly and do not fire).
    if (window.helped) window.helped('stockpile_sim_run');
    byId('stockpile-result').scrollIntoView({ block: 'nearest' });
  }
  else byId('stockpile-form').reportValidity();
});
byId('stockpile-form').addEventListener('input', function(){
  if (!byId('stockpile-result').hidden) renderStockpile(false);
});
/* ===== Points room — automatic from consultation & stockpile results (no user input) ===== */
var pointsState = { consult: undefined, stockpile: undefined };
function fillPoints(prefix, total){
  var totalEl = byId(prefix + '-total'), ptsEl = byId(prefix + '-points'), netEl = byId(prefix + '-net');
  if (!totalEl) return;
  if (total === undefined) { totalEl.textContent = '—'; ptsEl.textContent = '—'; netEl.textContent = '—'; return; }
  if (total === null) { totalEl.textContent = '価格要確認'; ptsEl.textContent = '—'; netEl.textContent = '—'; return; }
  var pts = Math.floor(total * 0.01);
  totalEl.textContent = yen(total);
  ptsEl.textContent = pts.toLocaleString('ja-JP') + 'pt';
  netEl.textContent = yen(total - pts);
}
function updatePointsRoom(){
  fillPoints('points-consult', pointsState.consult);
  fillPoints('points-stock', pointsState.stockpile);
  var hint = byId('points-hint');
  if (hint) hint.hidden = pointsState.consult !== undefined || pointsState.stockpile !== undefined;
}
(function initPointsFromHistory(){
  var list = loadHistory();
  for (var i = 0; i < list.length; i++) {
    if (pointsState.consult === undefined && list[i].type === 'consult' && list[i].total !== undefined) pointsState.consult = list[i].total;
    if (pointsState.stockpile === undefined && list[i].type === 'stockpile' && list[i].totalMin !== undefined) pointsState.stockpile = list[i].totalMin;
    if (pointsState.consult !== undefined && pointsState.stockpile !== undefined) break;
  }
  updatePointsRoom();
})();
