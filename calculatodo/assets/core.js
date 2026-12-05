/* Pure calculation functions: no browser APIs, suitable for Node tests. */
(function (root) {
  'use strict';
  const UNIT_GROUPS = {
    length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, mi: 1609.344, yd: 0.9144, ft: 0.3048, in: 0.0254 },
    mass: { kg: 1, g: 0.001, mg: 0.000001, t: 1000, lb: 0.45359237, oz: 0.028349523125 },
    volume: { l: 1, ml: 0.001, m3: 1000, tsp: 0.00492892159375, tbsp: 0.01478676478125, cup: 0.2365882365, gal: 3.785411784 },
    area: { m2: 1, km2: 1_000_000, cm2: 0.0001, ha: 10000, acre: 4046.8564224, ft2: 0.09290304 },
    speed: { 'm/s': 1, 'km/h': 1 / 3.6, mph: 0.44704, knot: 0.514444444444 },
    temperature: { c: 1, f: 1, k: 1 }
  };
  function finite(...values) {
    if (values.some(v => typeof v !== 'number' || !Number.isFinite(v))) throw new Error('Enter valid finite numbers.');
  }
  function percentageOf(total, rate) { finite(total, rate); return total * rate / 100; }
  function whatPercent(part, total) { finite(part, total); if (total === 0) throw new Error('The total cannot be zero.'); return part / total * 100; }
  function percentageChange(previous, current) { finite(previous, current); if (previous === 0) throw new Error('The previous value cannot be zero.'); return (current - previous) / Math.abs(previous) * 100; }
  function ruleOfThree(a, b, c) { finite(a, b, c); if (a === 0) throw new Error('A cannot be zero.'); return b * c / a; }
  function compoundInterest(principal, rate, periods) {
    finite(principal, rate, periods);
    if (principal < 0 || rate <= -100 || periods < 0 || !Number.isInteger(periods)) throw new Error('Use a non-negative principal, a rate greater than −100%, and a non-negative whole number of periods.');
    const future = principal * Math.pow(1 + rate / 100, periods);
    if (!Number.isFinite(future)) throw new Error('The result is too large to calculate.');
    return { future, interest: future - principal };
  }
  function convert(value, category, from, to) {
    finite(value);
    const units = UNIT_GROUPS[category];
    if (!units || !(from in units) || !(to in units)) throw new Error('Choose compatible units.');
    let result;
    if (category === 'temperature') {
      const kelvin = from === 'c' ? value + 273.15 : from === 'f' ? (value - 32) * 5 / 9 + 273.15 : value;
      if (kelvin < 0) throw new Error('Temperature cannot be below absolute zero.');
      let c;
      if (from === 'c') c = value;
      else if (from === 'f') c = (value - 32) * 5 / 9;
      else c = value - 273.15;
      if (to === 'c') result = c;
      else if (to === 'f') result = c * 9 / 5 + 32;
      else result = c + 273.15;
    } else result = value * units[from] / units[to];
    if (!Number.isFinite(result)) throw new Error('The result is too large to calculate.');
    return result;
  }
  function inflation(amount, rate) { finite(amount, rate); if (rate <= -100) throw new Error('The rate must be greater than −100%.'); return { updated: amount * (1 + rate / 100), change: amount * rate / 100 }; }
  function vat(amount, rate, mode = 'exclusive') {
    finite(amount, rate);
    if (amount < 0 || rate < 0) throw new Error('Amount and tax rate must be non-negative.');
    if (mode === 'inclusive') {
      const net = amount / (1 + rate / 100);
      return { net, tax: amount - net, total: amount };
    }
    const tax = amount * rate / 100;
    return { net: amount, tax, total: amount + tax };
  }
  function scaleRecipe(amount, originalServings, targetServings) {
    finite(amount, originalServings, targetServings);
    if (amount < 0 || originalServings <= 0 || targetServings <= 0) throw new Error('Amount must be non-negative and serving counts must be greater than zero.');
    return amount * targetServings / originalServings;
  }
  function average(values) {
    if (!Array.isArray(values)) throw new Error('Provide a list of grades.');
    const present = values.filter(v => v !== null && v !== undefined && v !== '');
    if (!present.length) throw new Error('Enter at least one grade.');
    const nums = present.map(Number); finite(...nums);
    return { average: nums.reduce((sum, value) => sum + value, 0) / nums.length, count: nums.length };
  }
  function dateDifference(start, end) {
    const parse = s => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) throw new Error('Choose two valid dates.');
      const [y, m, d] = s.split('-').map(Number);
      const ms = Date.UTC(y, m - 1, d);
      const check = new Date(ms);
      if (check.getUTCFullYear() !== y || check.getUTCMonth() !== m - 1 || check.getUTCDate() !== d) throw new Error('Choose two valid dates.');
      return ms;
    };
    const a = parse(start), b = parse(end);
    return { days: Math.abs((b - a) / 86400000), reversed: b < a };
  }
  function calories(values, servings) {
    if (!Array.isArray(values)) throw new Error('Provide ingredient calorie values.');
    const present = values.filter(v => v !== null && v !== undefined && v !== '');
    if (!present.length) throw new Error('Enter at least one ingredient value.');
    const nums = present.map(Number); finite(...nums, servings);
    if (nums.some(v => v < 0) || servings <= 0) throw new Error('Calories must be non-negative and servings must be greater than zero.');
    const total = nums.reduce((sum, value) => sum + value, 0);
    return { total, perServing: total / servings, count: nums.length };
  }
  const api = { UNIT_GROUPS, percentageOf, whatPercent, percentageChange, ruleOfThree, compoundInterest, convert, inflation, vat, scaleRecipe, average, dateDifference, calories };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.CALCULATODO_CORE = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
