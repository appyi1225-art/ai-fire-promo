// 値上げ率の計算（店全体の利益で考える）。ブラウザとテストの両方で使う。入力はすべて月の円・率は小数（0.05＝5%）
(function (root) {
  function base(i) { const prop = Math.min(i.propCost || 0, i.other || 0); const p = i.sales > 0 ? prop / i.sales : 0;
    const profit0 = i.sales - i.food - i.labor - i.rent - i.util - i.other;
    const fixedNew = (i.labor + i.laborUp) + i.rent + i.util * (1 + i.utilRate) + (i.other - prop);
    const foodNew = i.food * (1 + i.foodRate); return { p, profit0, fixedNew, foodNew }; }
  /** 値上げしない場合の利益 */
  function profitNoRaise(i) { const b = base(i); return i.sales * (1 - b.p) - b.foodNew - b.fixedNew; }
  /** 目標の利益（既定は今の利益）に戻す値上げ率。客数の変化 cust（-0.03＝3%減） */
  function needRate(i, cust = 0, target = null) { const b = base(i); const T = target == null ? b.profit0 : target; const d = i.sales * (1 + cust) * (1 - b.p); if (d <= 0) return null; return (T + b.foodNew * (1 + cust) + b.fixedNew) / d - 1; }
  /** ある値上げ率で、目標の利益を保てる客数の減少の上限（-0.05＝5%減まで） */
  function maxCustDrop(i, rate, target = null) { const b = base(i); const T = target == null ? b.profit0 : target; const m = i.sales * (1 + rate) * (1 - b.p) - b.foodNew; if (m <= 0) return null; return (T + b.fixedNew) / m - 1; }
  /** メニューの新しい価格（unit 円単位で切り上げ） */
  function newPrice(price, rate, unit = 10) { return Math.ceil(price * (1 + rate) / unit) * unit; }
  /** 人件費の増加額：時給の上げ幅 × 人数 × 1人の月の時間 */
  function laborUp(wageUp, people, hours) { return wageUp * people * hours; }
  const api = { profitNoRaise, needRate, maxCustDrop, newPrice, laborUp, base };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Neage = api;
})(this);
