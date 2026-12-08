// Ported verbatim from the current live site (Muse Space v16, index.html inline scripts).
// Only adaptations: asset paths prefixed with ../../ for this page depth, and two
// guarded DOM appends (department links / gift shelf) that are no-ops where the
// elements exist. Affiliate URL construction is byte-identical to v16.
// Consult + history + points-room logic, verbatim from v16 script 2
// (catalog data is in v16-catalog.js, loaded before this file).
'use strict';
var categories = [
  ['法人ギフト・記念品','記念品・名入れ菓子'],
  ['事務用品','文具・コピー用紙'],
  ['オフィス家具','机・椅子・収納'],
  ['接待・贈答','手土産・お中元・お歳暮'],
  ['IT機器','PC・周辺機器'],
  ['衛生・清掃','洗剤・衛生用品'],
  ['防災用品','備蓄食品・防災セット'],
  ['社内イベント','景品・周年行事'],
  ['福利厚生','飲料・社員向けギフト'],
  ['物流資材','段ボール・梱包材'],
  ['ユニフォーム','作業着・制服'],
  ['法人サービス','印刷・通信・外注']
];
var byId = function(id){ return document.getElementById(id); };
var purchase = byId('purchase');
var category = byId('category');
var purpose = purchase.elements.namedItem('purpose');
var yen = function(n){ return new Intl.NumberFormat('ja-JP').format(Math.round(n)) + '円'; };

var features = [
  ['gift', '贈る相手の顔を思い浮かべて。', '名入れや配りやすさを比べ、記念日にふさわしい一品を。'],
  ['work', 'いつもの備品を、手際よく。', '必要な枚数から、まとめ買いする箱数と商品代を確認。'],
  ['work', '働く場所に、心地よさを。', '座り心地や搬入条件を確認して、毎日の仕事環境を整えます。'],
  ['gift', 'ご挨拶に、気の利いた一品を。', '人数や場面に合わせて、個包装や日持ちを確認。'],
  ['work', 'デスクまわりを軽やかに。', '機器の接続方式や互換性を確認しながら選べます。'],
  ['style', '清潔な職場を、切らさない。', '補充する本数と、いま使っている容器との相性を確認。'],
  ['style', 'もしもの日の、備えを選ぶ。', '保存食の内容と、必要な備蓄セット数を見比べます。'],
  ['gift', '会場が沸く瞬間を、仕込む。', '社内イベントの景品を、予算と引換条件から選べます。'],
  ['style', '働く人に、うれしいひと息。', '飲料の必要本数から、購入するケース数を計算。'],
  ['work', '送る仕事にも、段取りを。', '必要枚数と寸法を確認し、梱包資材を選びます。'],
  ['work', '働く服に、機能と統一感を。', '作業環境に合う素材、色、サイズを確認。'],
  ['work', '第一印象を、小さな一枚に。', '名刺の仕様と印刷ロットを比べ、手配を進めます。']
];
var visuals = [
  ['gifts', '個包装の記念菓子とメッセージカードを確認する手元'],
  ['stationery', 'コピー用紙・文具・封筒を整理した事務用品の一覧'],
  ['furniture', 'デスク・オフィスチェア・収納を備えた明るいオフィス'],
  ['hospitality', '訪問先への手土産に選ぶ菓子の詰め合わせと紙袋'],
  ['technology', 'モニター・パソコン・USBハブを備えたデスク'],
  ['cleaning', '洗剤・詰め替え容器・清掃クロスを整理した棚'],
  ['emergency', '飲料水・保存食・ライトなどの職場用防災備蓄'],
  ['events', '景品と装花を用意した社内イベント会場'],
  ['wellbeing', '飲料と軽食を備えた社員の休憩スペース'],
  ['packaging', '段ボールと緩衝材を用意して梱包サイズを測る手元'],
  ['uniforms', '作業着・シャツ・エプロンと生地見本'],
  ['printing', '名刺と印刷用紙の質感を比較する手元']
];

function categoryHash(name){ return '#category=' + encodeURIComponent(name); }
categories.forEach(function(pair, index){
  var name = pair[0], description = pair[1];
  category.add(new Option(name, name));
  var link = document.createElement('a');
  link.href = categoryHash(name);
  var title = document.createElement('strong');
  title.textContent = name;
  var note = document.createElement('span');
  note.textContent = description;
  link.append(title, note);
  var linksBox = document.getElementById(features[index][0] + '-links');
  if (linksBox) linksBox.append(link);
});

function renderCategoryFeature(){
  var index = categories.findIndex(function(pair){ return pair[0] === category.value; });
  if (index < 0) return;
  var dept = features[index][0], title = features[index][1], copy = features[index][2];
  var feature = byId('category-feature');
  byId('feature-category').textContent = category.value;
  byId('feature-title').textContent = title;
  byId('feature-copy').textContent = copy;
  var image = byId('feature-image');
  image.src = '../../assets/visuals/' + visuals[index][0] + '.webp';
  image.alt = visuals[index][1];
  byId('consult-title').textContent = category.value + 'を比べる';
  document.body.classList.add('feature-view');
  document.title = category.value + ' ｜ reiclam';
  feature.hidden = false;
  feature.dataset.department = dept;
  if (typeof image.animate === 'function' && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    image.getAnimations().forEach(function(a){ a.cancel(); });
    image.animate([{ opacity: .7, transform: 'scale(1.045)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 850, easing: 'ease-out' });
  }
}
function clearResult(){
  byId('registered-result').hidden = true;
  byId('quote-panel').hidden = true;
  byId('quote-toggle').setAttribute('aria-expanded', 'false');
  byId('ringi-panel').hidden = true;
  byId('ringi-toggle').setAttribute('aria-expanded', 'false');
  byId('ringi-links').hidden = true;
}
function updatePurchase(){
  var quantity = purchase.elements.namedItem('quantity');
  var budget = purchase.elements.namedItem('budget');
  byId('unit-budget').textContent = (quantity.validity.valid && budget.validity.valid && quantity.valueAsNumber > 0)
    ? yen(Math.floor(budget.valueAsNumber / quantity.valueAsNumber)) : '—';
  purpose.setCustomValidity('');
  var entry = categoryCatalog[category.value];
  byId('quantity-unit').textContent = '（' + (entry ? entry[0] : '点') + '）';
  clearResult();
}
purchase.addEventListener('input', updatePurchase);
byId('example').addEventListener('click', function(){
  category.value = categories[0][0];
  purpose.value = '退任する役員から社員150人に贈る記念品。手渡ししやすい個包装で、社名やお礼の言葉を入れたい。';
  purchase.elements.namedItem('quantity').value = '150';
  purchase.elements.namedItem('budget').value = '150000';
  purchase.elements.namedItem('delivery').value = '';
  purchase.elements.namedItem('priority').value = '総合的なバランス';
  setCategoryRoute(category.value);
  updatePurchase();
  purpose.focus();
});
purchase.addEventListener('submit', function(event){
  event.preventDefault();
  if (!purpose.value.trim()) {
    purpose.setCustomValidity('購入目的を入力してください。');
    purchase.reportValidity();
    return;
  }
  showRegisteredProducts(new FormData(purchase));
});
category.addEventListener('change', function(){
  setCategoryRoute(category.value);
  updatePurchase();
});
function setCategoryRoute(name){
  if (location.hash !== categoryHash(name)) history.pushState(null, '', categoryHash(name));
  renderCategoryFeature();
}
function applyCategoryRoute(){
  var hash = location.hash;
  var requested = null;
  try { requested = new URLSearchParams(hash.slice(1)).get('category'); } catch(e) {}
  var found = categories.some(function(pair){ return pair[0] === requested; });
  if (found) {
    category.value = requested;
    renderCategoryFeature();
    byId('category-feature').scrollIntoView();
    updatePurchase();
    return;
  }
  if (hash === '#purchase' && document.body.classList.contains('feature-view')) return;
  byId('category-feature').hidden = true;
  document.body.classList.remove('feature-view');
  byId('consult-title').textContent = '今日は何を選びますか？';
  document.title = 'AI総務部 楽天市場コンセプトショップ | reiclam';
  if (hash) { var el = byId(hash.slice(1)); if (el) el.scrollIntoView(); }
}
window.addEventListener('hashchange', applyCategoryRoute);
byId('category-feature').querySelector('a[href="#purchase"]').addEventListener('click', function(event){
  event.preventDefault();
  byId('purchase').scrollIntoView();
  purpose.focus({ preventScroll: true });
});
byId('quote-toggle').addEventListener('click', function(event){
  var panel = byId('quote-panel');
  panel.hidden = !panel.hidden;
  event.currentTarget.setAttribute('aria-expanded', String(!panel.hidden));
  if (!panel.hidden) byId('quote-draft').focus();
});
byId('ringi-toggle').addEventListener('click', function(event){
  var panel = byId('ringi-panel');
  panel.hidden = !panel.hidden;
  event.currentTarget.setAttribute('aria-expanded', String(!panel.hidden));
  if (!panel.hidden) byId('ringi-draft').focus();
});
byId('ringi-copy').addEventListener('click', function(){
  var draft = byId('ringi-draft');
  var note = byId('ringi-note');
  function done(){ note.textContent = '稟議ドラフトをコピーしました。'; setTimeout(function(){ note.textContent = ''; }, 4000); }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(draft.value).then(done, function(){ draft.select(); document.execCommand('copy'); done(); });
  } else { draft.select(); document.execCommand('copy'); done(); }
});
byId('ringi-download').addEventListener('click', function(){
  var blob = new Blob([byId('ringi-draft').value], { type: 'text/plain;charset=utf-8' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'reiclam-ringi-draft.txt';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(function(){ URL.revokeObjectURL(a.href); }, 4000);
  var note = byId('ringi-note');
  note.textContent = '稟議ドラフトをダウンロードしました。';
  setTimeout(function(){ note.textContent = ''; }, 4000);
});
byId('print-comparison').addEventListener('click', function(){
  var status = byId('registered-status').textContent;
  var context = byId('print-context').textContent;
  var rows = [];
  byId('registered-cards').querySelectorAll('.product-card').forEach(function(card){
    var name = card.querySelector('h3') ? card.querySelector('h3').textContent : '';
    var texts = [];
    card.querySelectorAll('p, span').forEach(function(el){ if (el.textContent.trim()) texts.push(el.textContent.trim()); });
    var link = card.querySelector('a');
    rows.push({ name: name, texts: texts, href: link ? link.href : '' });
  });
  var esc = function(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); };
  var body = rows.map(function(r){
    return '<tr><td>' + esc(r.name) + '</td><td>' + esc(r.texts.join(' ／ ')) + '</td><td>' + (r.href ? '<a href="' + esc(r.href) + '">楽天市場で見る</a>' : '') + '</td></tr>';
  }).join('');
  var html = '<!doctype html><html lang="ja"><head><meta charset="utf-8"><title>購買候補の比較表 ｜ reiclam</title>'
    + '<style>body{font-family:sans-serif;color:#241f1c;margin:32px;line-height:1.6}h1{font-size:20px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #ccc;padding:8px 10px;text-align:left;vertical-align:top;font-size:14px}.muted{color:#63594f;font-size:13px}</style></head><body>'
    + '<h1>購買候補の比較表</h1><p>' + esc(status) + '</p><p class="muted">' + esc(context) + '</p>'
    + '<table><tr><th>商品</th><th>店舗・金額</th><th>リンク</th></tr>' + body + '</table>'
    + '<p class="muted">広告・PR　リンクはレイクラムの楽天アフィリエイト専用リンクです。価格・送料・在庫は楽天の商品ページでご確認ください。このファイルをブラウザで開き、印刷メニューからPDF保存もできます。</p>'
    + '</body></html>';
  var blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'reiclam-comparison.html';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(function(){ URL.revokeObjectURL(a.href); }, 4000);
  var note = document.createElement('p');
  note.className = 'muted';
  note.textContent = '比較表ファイルをダウンロードしました。開いて印刷・PDF保存ができます。';
  byId('registered-result').append(note);
  setTimeout(function(){ note.remove(); }, 6000);
});

var giftProducts = [
  { "name": "写真・名入れプリントクッキー", "shop": "クレープ工房", "price": 232, "minimum": 20, "unit": "枚",
    "image": "../../assets/products/g-cookie.jpg",
    "href": "https://hb.afl.rakuten.co.jp/ichiba/59e9f5a4.ba3f7478.59e9f5a5.22203208/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fcrepe%2Fstck%2F&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjI0MHgyNDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MSwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9" },
  { "name": "名入れドリップコーヒー", "shop": "やぶ珈琲", "price": 280, "minimum": 1, "unit": "袋",
    "image": "../../assets/products/g-coffee.jpg",
    "href": "https://hb.afl.rakuten.co.jp/ichiba/59e9df05.36693658.59e9df06.0e5d667c/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fyabucoffee%2Fyabucoffee0099%2F&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjI0MHgyNDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MSwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9" },
  { "name": "周年記念 ロゴ入り1合米", "shop": "komete お米ギフト専門店", "price": 450, "minimum": 5, "unit": "袋", "variable": true,
    "image": "../../assets/products/g-rice.jpg",
    "href": "https://hb.afl.rakuten.co.jp/ichiba/59e9ded1.b219502b.59e9ded2.571b7f56/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fsendai-date-farm%2Fgift-rice-anniversary-150g%2F&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjI0MHgyNDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MSwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9" }
];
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
var giftBox = byId('gift-products');
if (giftBox) giftProducts.forEach(function(product){ giftBox.append(giftCard(product)); });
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
function refillConsult(rec){
  category.value = rec.category;
  setCategoryRoute(rec.category);
  purpose.value = rec.purpose;
  purchase.elements.namedItem('quantity').value = rec.quantity;
  purchase.elements.namedItem('budget').value = rec.budget;
  purchase.elements.namedItem('delivery').value = rec.delivery || '';
  var pr = purchase.elements.namedItem('priority');
  if (pr) pr.value = rec.priority;
  showRegisteredProducts(new FormData(purchase));
  byId('registered-result').scrollIntoView({ block: 'nearest' });
}
function buildHistoryDetail(rec){
  var wrap = document.createElement('div');
  wrap.className = 'history-detail';
  if (rec.type === 'consult') {
    var status = document.createElement('p');
    status.textContent = '用途：' + rec.purpose + ' ／ 必要数 ' + Number(rec.quantity).toLocaleString('ja-JP') + rec.unit
      + ' ／ 予算 ' + yen(rec.budget) + ' ／ 重視すること：' + rec.priority
      + (rec.delivery ? ' ／ 希望納品日：' + rec.delivery : '');
    wrap.append(status);
    var grid = document.createElement('div');
    grid.className = 'category-grid';
    rec.items.forEach(function(item){
      var product = { name: item.name, shop: item.shop, price: item.price, size: item.size, minimum: item.minimum, unit: item.unit, image: item.image, note: item.note, variable: item.variable, href: item.href };
      grid.append(giftCard(product, { count: item.count, total: item.total, state: item.state }));
    });
    wrap.append(grid);
    if (rec.ringi) {
      var head = document.createElement('h4');
      head.textContent = '保存された稟議ドラフト';
      var label = document.createElement('label');
      var ta = document.createElement('textarea');
      ta.rows = 12;
      ta.readOnly = true;
      ta.value = rec.ringi;
      label.append(ta);
      var acts = document.createElement('div');
      acts.className = 'actions';
      var copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'button secondary';
      copyBtn.textContent = 'ドラフトをコピーする';
      var dlBtn = document.createElement('button');
      dlBtn.type = 'button';
      dlBtn.className = 'button secondary';
      dlBtn.textContent = 'ドラフトをダウンロード';
      var note = document.createElement('span');
      note.className = 'muted';
      copyBtn.addEventListener('click', function(){
        function done(){ note.textContent = '稟議ドラフトをコピーしました。'; setTimeout(function(){ note.textContent = ''; }, 4000); }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(rec.ringi).then(done, function(){ ta.select(); document.execCommand('copy'); done(); });
        else { ta.select(); document.execCommand('copy'); done(); }
      });
      dlBtn.addEventListener('click', function(){
        var blob = new Blob([rec.ringi], { type: 'text/plain;charset=utf-8' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'reiclam-ringi-draft.txt';
        document.body.append(a);
        a.click();
        a.remove();
        setTimeout(function(){ URL.revokeObjectURL(a.href); }, 4000);
        note.textContent = '稟議ドラフトをダウンロードしました。';
        setTimeout(function(){ note.textContent = ''; }, 4000);
      });
      acts.append(copyBtn, dlBtn, note);
      wrap.append(head, label, acts);
    }
    var refillActs = document.createElement('div');
    refillActs.className = 'actions';
    var refillBtn = document.createElement('button');
    refillBtn.type = 'button';
    refillBtn.className = 'button';
    refillBtn.textContent = 'この条件で再検討する';
    refillBtn.addEventListener('click', function(){ refillConsult(rec); });
    refillActs.append(refillBtn);
    wrap.append(refillActs);
  } else {
    var s = document.createElement('p');
    s.textContent = '従業員 ' + Number(rec.employees).toLocaleString('ja-JP') + '人'
      + (rec.guest ? '（来客・取引先分として約10%上乗せ）' : '') + ' ／ 対象 ' + Number(rec.people).toLocaleString('ja-JP') + '人分';
    wrap.append(s);
    var needsBox = document.createElement('div');
    needsBox.className = 'needs';
    rec.needs.forEach(function(n){
      var div = document.createElement('div');
      var span = document.createElement('span');
      span.textContent = n[0];
      var out = document.createElement('output');
      out.textContent = n[1];
      var p = document.createElement('p');
      p.className = 'muted';
      p.textContent = n[2];
      div.append(span, out, p);
      needsBox.append(div);
    });
    wrap.append(needsBox);
    var grid2 = document.createElement('div');
    grid2.className = 'category-grid';
    rec.items.forEach(function(item){
      var product = { name: item.name, shop: item.shop, price: item.price, size: 1, unit: 'セット', image: item.image, note: item.note, href: item.href };
      grid2.append(giftCard(product, { count: item.sets, total: item.total, state: item.basis }));
    });
    wrap.append(grid2);
    var refillActs2 = document.createElement('div');
    refillActs2.className = 'actions';
    var refillBtn2 = document.createElement('button');
    refillBtn2.type = 'button';
    refillBtn2.className = 'button';
    refillBtn2.textContent = 'この条件で再計算する';
    refillBtn2.addEventListener('click', function(){
      var form = byId('stockpile-form');
      form.elements.namedItem('employees').value = rec.employees;
      form.elements.namedItem('guest').checked = !!rec.guest;
      renderStockpile(false);
      byId('stockpile-result').scrollIntoView({ block: 'nearest' });
    });
    refillActs2.append(refillBtn2);
    wrap.append(refillActs2);
  }
  return wrap;
}
function renderHistory(){
  var list = loadHistory();
  var box = byId('history-list');
  if (!box) return;
  byId('history-count').textContent = list.length ? '全' + list.length + '件（新しい順）' : '';
  byId('history-clear').hidden = !list.length;
  if (!list.length) {
    var empty = document.createElement('p');
    empty.className = 'muted';
    empty.textContent = 'まだ検討履歴はありません。購買相談や備蓄シミュレーターを実行すると、ここに自動で残ります。';
    box.replaceChildren(empty);
    return;
  }
  box.replaceChildren.apply(box, list.map(function(rec){
    var item = document.createElement('article');
    item.className = 'history-item';
    var meta = document.createElement('div');
    meta.className = 'history-meta';
    var title = document.createElement('h3');
    title.textContent = rec.type === 'consult' ? '購買相談 ― ' + rec.category : '備蓄シミュレーター';
    var date = document.createElement('span');
    date.className = 'muted';
    date.textContent = historyDate(rec.at);
    meta.append(title, date);
    var sum = document.createElement('p');
    if (rec.type === 'consult') {
      sum.textContent = '必要数 ' + Number(rec.quantity).toLocaleString('ja-JP') + rec.unit + ' ／ 予算 ' + yen(rec.budget)
        + ' ／ 推奨候補の概算 ' + (rec.total === null || rec.total === undefined ? '要確認' : yen(rec.total)) + '（' + rec.verdict + '）';
    } else {
      sum.textContent = '対象 ' + Number(rec.people).toLocaleString('ja-JP') + '人分 ／ 概算予算の目安 '
        + (rec.totalMin === null || rec.totalMin === undefined ? '要確認' : yen(rec.totalMin) + '〜（候補により異なります）');
    }
    var acts = document.createElement('div');
    acts.className = 'actions';
    var isOpen = openHistoryId === rec.id;
    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'button secondary';
    toggle.textContent = isOpen ? '閉じる' : '候補と稟議を再表示する';
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.addEventListener('click', function(){ openHistoryId = isOpen ? null : rec.id; renderHistory(); });
    var del = document.createElement('button');
    del.type = 'button';
    del.className = 'button secondary';
    del.textContent = 'この履歴を削除';
    del.addEventListener('click', function(){ if (openHistoryId === rec.id) openHistoryId = null; removeHistory(rec.id); });
    acts.append(toggle, del);
    item.append(meta, sum, acts);
    if (isOpen) item.append(buildHistoryDetail(rec));
    return item;
  }));
}
byId('history-clear').addEventListener('click', function(){
  openHistoryId = null;
  saveHistory([]);
  renderHistory();
});
renderHistory();
function showRegisteredProducts(data){
  var name = data.get('category');
  var quantity = Number(data.get('quantity'));
  var budget = Number(data.get('budget'));
  var entry = categoryCatalog[name];
  var unit, note, products;
  if (entry) { unit = entry[0]; note = entry[1]; products = registeredProducts(entry[2], unit); }
  else { unit = '点'; note = ''; products = giftProducts; }
  var estimates = products.map(function(product){
    var size = product.size != null ? product.size : 1;
    var sets = Math.ceil(Math.max(quantity, product.minimum != null ? product.minimum : 1) / size);
    var total = product.price === null ? null : sets * product.price;
    var state = total === null ? '価格・予算適合は要確認'
      : total > budget ? '商品代が予算を超えます'
      : product.variable ? '下限価格で計算。仕様別の価格は要確認'
      : '商品代の目安は予算内';
    return { product: product, sets: sets, count: sets * size, total: total, state: state };
  });
  if (data.get('priority') === '価格・コスト削減') {
    estimates.sort(function(a,b){ return (a.total == null ? Infinity : a.total) - (b.total == null ? Infinity : b.total); });
  } else {
    var prio = function(item){ return item.total === null ? 2 : item.total > budget ? 3 : item.product.variable ? 1 : 0; };
    estimates.sort(function(a,b){ return prio(a) - prio(b); });
  }
  byId('registered-cards').replaceChildren.apply(byId('registered-cards'), estimates.map(function(e){ return giftCard(e.product, e); }));
  byId('registered-status').textContent = name + ' ／ ' + estimates.length + '候補 ／ 必要数 ' + quantity.toLocaleString('ja-JP')
    + unit + ' ／ 予算 ' + yen(budget) + '。' + note
    + (data.get('delivery') ? '希望納品日：' + data.get('delivery') + '。納品可否は店舗で確認してください。' : '');
  byId('print-context').textContent = '用途：' + data.get('purpose').trim() + ' ／ 重視すること：' + data.get('priority') + '。';
  byId('quote-draft').value = [
    'お世話になっております。下記の条件で法人購入の見積もりをお願いいたします。',
    '用途：' + data.get('purpose').trim(),
    'カテゴリー：' + name,
    '必要数量：' + quantity.toLocaleString('ja-JP') + unit,
    '希望納品日：' + (data.get('delivery') || '応相談'),
    'ご確認事項：税込商品代、送料、必要セット数、在庫、納品予定日、見積書の発行可否',
    'よろしくお願いいたします。'
  ].join('\n');
  var top = estimates[0];
  var comparisonLines = estimates.map(function(e){
    var size = e.product.size != null ? e.product.size : 1;
    var pUnit = e.product.unit || unit;
    return '・' + e.product.name + '（楽天市場「' + e.product.shop + '」）'
      + '：1セット ' + size.toLocaleString('ja-JP') + pUnit + '入り、単価 ' + (e.product.price === null ? '要確認' : yen(e.product.price))
      + '、必要 ' + e.sets.toLocaleString('ja-JP') + 'セット（合計 ' + e.count.toLocaleString('ja-JP') + pUnit + '）、商品代 ' + (e.total === null ? '要確認' : yen(e.total))
      + '。判定：' + e.state + '。'
      + '\n　商品ページ（楽天市場）：' + e.product.href;
  });
  var topAmount = top.total === null ? '要確認' : yen(top.total);
  byId('ringi-draft').value = [
    '件名：【稟議】' + name + 'の購入について（概算 ' + topAmount + '）',
    '',
    '1. 購入目的',
    data.get('purpose').trim(),
    'カテゴリー：' + name + '／必要数量：' + quantity.toLocaleString('ja-JP') + unit + '／総予算：' + yen(budget),
    '',
    '2. 候補の比較と選定理由',
    comparisonLines.join('\n'),
    '重視すること：「' + data.get('priority') + '」。候補を比較したうえで、総予算 ' + yen(budget) + ' の範囲内であること、単価と入数をもとに選定しました。',
    '',
    '3. 金額の概算',
    '推奨候補「' + top.product.name + '」の商品代は ' + topAmount + ' です（送料は別途。最終金額は楽天市場の商品ページで確認します）。',
    top.total === null ? '※推奨候補の価格が未確認のため、金額は「要確認」としています。発注前に商品ページで価格をご確認ください。' : '※価格は当サイト登録時の参考価格です（確認日は未記録）。最新の価格・在庫・送料は、発注前に楽天市場の商品ページでご確認ください。',
    '',
    '4. 発注先',
    '楽天市場「' + top.product.shop + '」',
    '推奨候補の商品ページ：' + top.product.href,
    '（承認後は上記リンクからそのまま注文できます。各候補の商品ページURLは「2. 候補の比較と選定理由」にも併記しています。）',
    '',
    '5. 納期',
    '希望納品日：' + (data.get('delivery') || '指定なし') + '。実際の納期は楽天市場の商品ページで確認のうえ発注します。',
    '',
    '以上、ご承認のほどよろしくお願いいたします。'
  ].join('\n');
  // Helped event: on the ringi tool page, the draft has just been generated.
  if (location.pathname.indexOf('/tools/ringi') !== -1 && window.helped) window.helped('ringi_draft_generated');
  var linkList = byId('ringi-link-list');
  linkList.replaceChildren.apply(linkList, estimates.map(function(e){
    var a = document.createElement('a');
    a.className = 'button';
    a.href = e.product.href;
    a.target = '_blank';
    a.rel = 'sponsored noopener noreferrer';
    a.textContent = e.product.name + ' を楽天で見る';
    a.setAttribute('aria-label', e.product.name + 'を楽天市場で見る・注文する（広告）');
    return a;
  }));
  byId('ringi-links').hidden = false;
  var topPts = top.total === null ? null : Math.floor(top.total * 0.01);
  byId('registered-points').textContent = top.total === null
    ? 'ポイント参考：推奨候補の価格が未確認のため、ポイントは計算できません。'
    : 'ポイント参考：基本付与1%で約 ' + topPts.toLocaleString('ja-JP') + 'pt（1pt＝1円換算で約' + yen(topPts) + '分）。ポイントを差し引いた実質負担の目安は約' + yen(top.total - topPts) + 'です。実際の付与は楽天の条件によります。';
  pointsState.consult = top.total;
  updatePointsRoom();
  addHistory({
    id: makeHistoryId(),
    type: 'consult',
    at: new Date().toISOString(),
    category: name,
    purpose: data.get('purpose').trim(),
    quantity: quantity,
    unit: unit,
    budget: budget,
    delivery: data.get('delivery') || '',
    priority: data.get('priority'),
    total: top.total,
    verdict: top.total === null ? '推奨候補の価格は要確認' : (top.total > budget ? '推奨候補は予算超過' : '推奨候補は予算内'),
    items: estimates.map(function(e){
      return {
        name: e.product.name, shop: e.product.shop, price: e.product.price,
        size: e.product.size != null ? e.product.size : null,
        minimum: e.product.minimum != null ? e.product.minimum : null,
        unit: e.product.unit || unit,
        image: e.product.image || '', note: e.product.note || '',
        variable: !!e.product.variable, href: e.product.href,
        sets: e.sets, count: e.count, total: e.total, state: e.state
      };
    }),
    ringi: byId('ringi-draft').value
  });
  byId('print-comparison').hidden = false;
  var section = byId('registered-result');
  section.hidden = false;
  section.scrollIntoView({ block: 'nearest' });
  // Helped event: on the catalog tool page, the consultation result is now displayed.
  if (location.pathname.indexOf('/tools/catalog') !== -1 && window.helped) window.helped('consult_completed');
}

applyCategoryRoute();
updatePurchase();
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
if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  var observer = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if (!entry.isIntersecting) return;
      entry.target.classList.add('arrived');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.editorial-departments > section, #sources, #benefits, #points').forEach(function(s){ observer.observe(s); });
}
