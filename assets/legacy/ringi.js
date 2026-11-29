'use strict';
// 稟議ドラフト生成：入力はブラウザ内でのみ処理し、送信・保存はしない。
const form = document.getElementById('ringi-form');
const yen = n => Number.isFinite(n) ? Math.round(n).toLocaleString('ja-JP') + '円' : '—';
const val = name => form.elements.namedItem(name).value.trim();
form.addEventListener('submit', e => {
  e.preventDefault();
  const lines = [];
  lines.push('件名：' + (val('subject') || '（件名）'));
  lines.push('');
  lines.push('1. 目的');
  lines.push(val('purpose') || '（目的・背景を入力してください）');
  lines.push('');
  lines.push('2. 内容と数量の根拠');
  lines.push('品目：' + (val('item') || '（品目）'));
  lines.push('数量：' + (val('base') || '（対象）') + ' × ' + (val('span') || '（期間）') + ' × ' + (val('per') || '（使用量）')
    + ' ＝ ' + (val('quantity') || '（数量）') + (val('unit') || ''));
  if (val('source')) lines.push('根拠：' + val('source'));
  lines.push('');
  lines.push('3. 比較表');
  lines.push('項目｜A案：' + (val('a-name') || 'A案') + '｜B案：' + (val('b-name') || 'B案'));
  lines.push('支払総額（税込）｜' + yen(form.elements.namedItem('a-price').valueAsNumber) + '｜' + yen(form.elements.namedItem('b-price').valueAsNumber));
  lines.push('備考｜' + (val('a-note') || '—') + '｜' + (val('b-note') || '—'));
  lines.push('結論｜' + (val('recommend') || '（推奨案と理由）'));
  lines.push('');
  lines.push('4. 金額');
  lines.push('支払総額（税込）：' + yen(form.elements.namedItem('total').valueAsNumber));
  lines.push('');
  lines.push('5. 希望納期');
  lines.push(val('deadline') || '応相談');
  lines.push('');
  lines.push('以上、ご決裁のほどよろしくお願いいたします。');
  document.getElementById('ringi-draft').value = lines.join('\n');
  const result = document.getElementById('ringi-result');
  result.hidden = false;
  result.scrollIntoView({ block: 'nearest' });
});
document.getElementById('ringi-copy').addEventListener('click', () => {
  const draft = document.getElementById('ringi-draft');
  draft.select();
  navigator.clipboard?.writeText(draft.value);
});
document.getElementById('ringi-print').addEventListener('click', () => window.print());
