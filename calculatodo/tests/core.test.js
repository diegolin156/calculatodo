const test = require('node:test');
const assert = require('node:assert/strict');
const C = require('../assets/core.js');

test('percentage calculations', () => {
  assert.equal(C.percentageOf(200, 15), 30);
  assert.equal(C.whatPercent(30, 200), 15);
  assert.equal(C.percentageChange(80, 100), 25);
  assert.equal(C.percentageChange(100, 80), -20);
  assert.throws(() => C.whatPercent(2, 0), /zero/);
  assert.throws(() => C.percentageChange(0, 10), /zero/);
});

test('direct rule of three and zero denominator validation', () => {
  assert.equal(C.ruleOfThree(2, 10, 5), 25);
  assert.throws(() => C.ruleOfThree(0, 10, 5), /zero/);
});

test('compound interest', () => {
  const r = C.compoundInterest(1000, 5, 2);
  assert.equal(r.future, 1102.5);
  assert.equal(r.interest, 102.5);
  assert.throws(() => C.compoundInterest(1000, -100, 2));
  assert.throws(() => C.compoundInterest(1000, 5, 1.5));
});

test('unit conversion stays within the selected dimension', () => {
  assert.equal(C.convert(1, 'length', 'km', 'm'), 1000);
  assert.ok(Math.abs(C.convert(0, 'temperature', 'c', 'f') - 32) < 1e-10);
  assert.equal(C.convert(32, 'temperature', 'f', 'c'), 0);
  assert.throws(() => C.convert(1, 'length', 'km', 'kg'), /compatible/);
});

test('inflation and VAT calculations', () => {
  assert.deepEqual(C.inflation(10000, 25), { updated: 12500, change: 2500 });
  assert.deepEqual(C.vat(1000, 21, 'exclusive'), { net: 1000, tax: 210, total: 1210 });
  const inc = C.vat(1210, 21, 'inclusive');
  assert.equal(inc.net, 1000);
  assert.equal(inc.tax, 210);
});

test('recipe scaling', () => {
  assert.equal(C.scaleRecipe(200, 4, 6), 300);
  assert.throws(() => C.scaleRecipe(200, 0, 6));
});

test('average ignores blank values but keeps zero grades', () => {
  assert.deepEqual(C.average([8, 7, '', null, 0]), { average: 5, count: 3 });
  assert.throws(() => C.average(['', null]));
});

test('date difference is timezone independent and validates calendar dates', () => {
  assert.deepEqual(C.dateDifference('2024-02-28', '2024-03-01'), { days: 2, reversed: false });
  assert.deepEqual(C.dateDifference('2024-03-01', '2024-02-28'), { days: 2, reversed: true });
  assert.throws(() => C.dateDifference('2024-02-30', '2024-03-01'));
});

test('recipe calories ignore empty optional ingredients', () => {
  assert.deepEqual(C.calories([200, 150, '', null], 2), { total: 350, perServing: 175, count: 2 });
  assert.throws(() => C.calories(['', null], 2));
  assert.throws(() => C.calories([100], 0));
});
