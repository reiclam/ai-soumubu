'use strict';
/* 元 app.js から購買相談まわりのロジックをそのまま移植（アフィリエイトリンク生成を含む）。
   ヒーロー動画制御は新サイトでは使わないため分離した。 */

const categories = [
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
const byId = id => document.getElementById(id);
const purchase = byId('purchase');
const category = byId('category');
const purpose = purchase.elements.namedItem('purpose');
const yen = n => new Intl.NumberFormat('ja-JP').format(Math.round(n)) + '円';

const features = [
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

function categoryHash(name) {
  return '#category=' + encodeURIComponent(name);
}
for (const [index, [name, description]] of categories.entries()) {
  category.add(new Option(name, name));
  const link = document.createElement('a');
  link.href = categoryHash(name);
  const title = document.createElement('strong');
  title.textContent = name;
  const note = document.createElement('span');
  note.textContent = description;
  link.append(title, note);
  document.getElementById(features[index][0] + '-links').append(link);
}

function renderCategoryFeature() {
  const index = categories.findIndex(([name]) => name === category.value);
  const [department, title, copy] = features[index];
  const feature = byId('category-feature');
  byId('feature-category').textContent = category.value;
  byId('feature-title').textContent = title;
  byId('feature-copy').textContent = copy;
  const image = byId('feature-image');
  const visuals = [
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
  const [asset, alt] = visuals[index];
  const src = '../../assets/visuals/' + asset + '.webp';
  image.src = src;
  image.alt = alt;
  byId('consult-title').textContent = category.value + 'を比べる';
  document.body.classList.add('feature-view');
  document.title = category.value + ' ｜ reiclam';
  feature.hidden = false;
  feature.dataset.department = department;

  if (typeof image.animate === 'function' && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    image.getAnimations().forEach(animation => animation.cancel());
    image.animate([{ opacity: .7, transform: 'scale(1.045)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 850, easing: 'ease-out' });
  }
}

function clearResult() {
  byId('registered-result').hidden = true;
  byId('quote-panel').hidden = true;
  byId('quote-toggle').setAttribute('aria-expanded', 'false');
}
function updatePurchase() {
  const quantity = purchase.elements.namedItem('quantity');
  const budget = purchase.elements.namedItem('budget');
  byId('unit-budget').textContent = quantity.validity.valid && budget.validity.valid
    ? yen(Math.floor(budget.valueAsNumber / quantity.valueAsNumber))
    : '—';
  purpose.setCustomValidity('');
  byId('quantity-unit').textContent = '（' + (categoryCatalog[category.value]?.[0] ?? '点') + '）';
  clearResult();
}
purchase.addEventListener('input', updatePurchase);
byId('example').addEventListener('click', () => {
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
purchase.addEventListener('submit', event => {
  event.preventDefault();
  if (!purpose.value.trim()) {
    purpose.setCustomValidity('購入目的を入力してください。');
    purchase.reportValidity();
    return;
  }
  const data = new FormData(purchase);
  showRegisteredProducts(data);
});
category.addEventListener('change', () => {
  setCategoryRoute(category.value);
  updatePurchase();
});

function setCategoryRoute(name) {
  if (location.hash !== categoryHash(name)) history.pushState(null, '', categoryHash(name));
  renderCategoryFeature();
}
function applyCategoryRoute() {
  const hash = location.hash;
  const requested = new URLSearchParams(hash.slice(1)).get('category');
  if (categories.some(([name]) => name === requested)) {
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
  document.title = 'reiclam ｜ SMART WORK, BEAUTIFUL LIFE.';
  if (hash) byId(hash.slice(1))?.scrollIntoView();
}
window.addEventListener('hashchange', applyCategoryRoute);
byId('category-feature').querySelector('a[href="#purchase"]').addEventListener('click', event => {
  event.preventDefault();
  byId('purchase').scrollIntoView();
  purpose.focus({ preventScroll: true });
});
byId('quote-toggle').addEventListener('click', event => {
  const panel = byId('quote-panel');
  panel.hidden = !panel.hidden;
  event.currentTarget.setAttribute('aria-expanded', String(!panel.hidden));
  if (!panel.hidden) byId('quote-draft').focus();
});
byId('print-comparison').addEventListener('click', () => window.print());

const giftProducts = [
  {
    "name": "写真・名入れプリントクッキー",
    "shop": "クレープ工房",
    "price": 232, "minimum": 20, "unit": "枚",
    "image": "https://image.rakuten.co.jp/crepe/cabinet/stck3.jpg",
    "href": "https://hb.afl.rakuten.co.jp/ichiba/59e9f5a4.ba3f7478.59e9f5a5.22203208/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fcrepe%2Fstck%2F&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjI0MHgyNDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MSwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9"
  },
  {
    "name": "名入れドリップコーヒー",
    "shop": "やぶ珈琲",
    "price": 280, "minimum": 1, "unit": "袋",
    "image": "https://image.rakuten.co.jp/yabucoffee/cabinet/06223224/imgrc0097691764.jpg",
    "href": "https://hb.afl.rakuten.co.jp/ichiba/59e9df05.36693658.59e9df06.0e5d667c/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fyabucoffee%2Fyabucoffee0099%2F&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjI0MHgyNDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MSwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9"
  },
  {
    "name": "周年記念 ロゴ入り1合米",
    "shop": "komete お米ギフト専門店",
    "price": 450, "minimum": 5, "unit": "袋", "variable": true,
    "image": "https://image.rakuten.co.jp/sendai-date-farm/cabinet/13490608/compass1792735616.jpg",
    "href": "https://hb.afl.rakuten.co.jp/ichiba/59e9ded1.b219502b.59e9ded2.571b7f56/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fsendai-date-farm%2Fgift-rice-anniversary-150g%2F&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjI0MHgyNDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MSwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9"
  }
];
function giftCard(product, estimate) {
  const card = document.createElement('article');
  card.className = 'product-card';
  const image = document.createElement('img');
  image.src = product.image;
  image.alt = product.name + 'の仕上がり例';
  image.loading = 'lazy';
  const name = document.createElement('h3');
  name.textContent = product.name;
  const shop = document.createElement('span');
  shop.textContent = product.shop;
  shop.className = 'muted';
  const link = document.createElement('a');
  link.className = 'button';
  link.href = product.href;
  link.target = '_blank';
  link.rel = 'sponsored noopener noreferrer';
  link.textContent = '楽天市場で見る・注文する';
  link.setAttribute('aria-label', product.name + 'を楽天市場で見る・注文する（広告）');
  if (product.image) card.append(image);
  card.append(name, shop);
  if (estimate) {
    const cost = document.createElement('p');
    const pack = estimate.count.toLocaleString('ja-JP') + product.unit;
    const subtotal = estimate.total === null ? '要確認' : yen(estimate.total) + (product.variable ? '〜' : '');
    const setText = product.size > 1 ? '（' + estimate.sets + 'セット × ' + product.size + product.unit + '）' : '';
    cost.textContent = '購入合計 ' + pack + setText + ' ／ 商品代 ' + subtotal;
    if (estimate.state) {
      const badge = document.createElement('p');
      badge.className = 'muted';
      badge.textContent = estimate.state;
      card.append(badge);
    }
    card.append(cost);
  }
  if (product.note) {
    const note = document.createElement('p');
    note.className = 'muted';
    note.textContent = product.note;
    card.append(note);
  }
  card.append(link);
  return card;
}

for (const product of giftProducts) byId('gift-products').append(giftCard(product));

function showRegisteredProducts(data) {
  const name = data.get('category');
  const quantity = Number(data.get('quantity'));
  const budget = Number(data.get('budget'));
  const [unit, note, rows] = categoryCatalog[name] ?? [];
  const products = rows ? registeredProducts(rows, unit) : giftProducts;
  const estimates = products.map(product => {
    const size = product.size ?? 1;
    const sets = Math.ceil(Math.max(quantity, product.minimum ?? 1) / size);
    const total = product.price === null ? null : sets * product.price;
    const state = total === null ? '価格・予算適合は要確認'
      : total > budget ? '商品代が予算を超えます'
      : product.variable ? '下限価格で計算。仕様別の価格は要確認'
      : '商品代の目安は予算内';
    return { product, sets, count: sets * size, total, state };
  });
  if (data.get('priority') === '価格・コスト削減') {
    estimates.sort((a, b) => (a.total ?? Infinity) - (b.total ?? Infinity));
  } else {
    const priority = item => item.total === null ? 2 : item.total > budget ? 3 : item.product.variable ? 1 : 0;
    estimates.sort((a, b) => priority(a) - priority(b));
  }
  byId('registered-cards').replaceChildren(...estimates.map(estimate => giftCard(estimate.product, estimate)));
  byId('registered-status').textContent = name + ' ／ ' + estimates.length + '候補 ／ 必要数 ' + quantity.toLocaleString('ja-JP')
    + (unit ?? '点') + ' ／ 予算 ' + yen(budget) + '。' + (note ?? '')
    + (data.get('delivery') ? '希望納品日：' + data.get('delivery') + '。納品可否は店舗で確認してください。' : '');
  byId('print-context').textContent = '用途：' + data.get('purpose').trim() + ' ／ 重視すること：' + data.get('priority') + '。';
  byId('quote-draft').value = [
    'お世話になっております。下記の条件で法人購入の見積もりをお願いいたします。',
    '用途：' + data.get('purpose').trim(),
    'カテゴリー：' + name,
    '必要数量：' + quantity.toLocaleString('ja-JP') + (unit ?? '点'),
    '希望納品日：' + (data.get('delivery') || '応相談'),
    'ご確認事項：税込商品代、送料、必要セット数、在庫、納品予定日、見積書の発行可否',
    'よろしくお願いいたします。'
  ].join('\n');
  byId('print-comparison').hidden = false;
  const section = byId('registered-result');
  section.hidden = false;
  section.scrollIntoView({ block: 'nearest' });
}

applyCategoryRoute();
updatePurchase();

const pointForm = byId('point-form');
pointForm.addEventListener('submit', event => event.preventDefault());
pointForm.addEventListener('input', () => {
  const total = pointForm.elements.namedItem('total');
  const points = pointForm.elements.namedItem('points');
  const hasTotal = total.validity.valid && Number.isFinite(total.valueAsNumber);
  const hasPoints = points.validity.valid && Number.isFinite(points.valueAsNumber);
  byId('point-total').textContent = hasTotal ? yen(total.valueAsNumber) : '—';
  byId('point-count').textContent = hasPoints ? points.valueAsNumber.toLocaleString('ja-JP') + 'pt' : '—';
  byId('point-net').textContent = hasTotal && hasPoints ? yen(total.valueAsNumber - points.valueAsNumber) : '—';
});


if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('arrived');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });
  document.querySelectorAll('.editorial-departments > section, #sources, #benefits, #points').forEach(section => observer.observe(section));
}


