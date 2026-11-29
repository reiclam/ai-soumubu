'use strict';
// 備蓄シミュレーター：記事「オフィス防災備蓄の必要量の計算方法」の計算式・予算相場に基づく。
// 1人あたり目安：水3L/日、食料3食/日、毛布1枚、携帯トイレ5回/日。
// 予算単価（30人・3日分の記事相場から換算）：水 40,000〜50,000円/270L、食料 80,000〜110,000円/270食、
// 毛布 20,000〜30,000円/30枚、携帯トイレ 20,000〜30,000円/450回分。
const form = document.getElementById('bichiku-form');
const fmt = n => Math.round(n).toLocaleString('ja-JP');
const sen = n => Math.round(n / 1000) * 1000;
function calc() {
  const people = form.elements.namedItem('people').valueAsNumber;
  const days = form.elements.namedItem('days').valueAsNumber;
  const out = id => document.getElementById(id);
  if (!Number.isFinite(people) || !Number.isFinite(days) || people < 1 || days < 1) {
    ['b-water','b-food','b-blanket','b-toilet','b-budget'].forEach(id => out(id).textContent = '—');
    return;
  }
  const waterL = people * 3 * days;
  const bottles = Math.ceil(waterL / 2);
  const boxes = Math.ceil(bottles / 6);
  const food = people * 3 * days;
  const blankets = people;
  const toilet = people * 5 * days;
  out('b-water').textContent = fmt(waterL) + 'L（2Lペットボトル ' + fmt(bottles) + '本 ＝ 2L×6本入り ' + fmt(boxes) + '箱）';
  out('b-food').textContent = fmt(food) + '食';
  out('b-blanket').textContent = fmt(blankets) + '枚';
  out('b-toilet').textContent = fmt(toilet) + '回分';
  const lo = waterL * (40000 / 270) + food * (80000 / 270) + blankets * (20000 / 30) + toilet * (20000 / 450);
  const hi = waterL * (50000 / 270) + food * (110000 / 270) + blankets * (30000 / 30) + toilet * (30000 / 450);
  out('b-budget').textContent = '約' + fmt(sen(lo)) + '〜' + fmt(sen(hi)) + '円';
}
form.addEventListener('input', calc);
form.addEventListener('submit', e => e.preventDefault());
calc();
