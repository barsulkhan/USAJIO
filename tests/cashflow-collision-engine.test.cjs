const assert = require('node:assert/strict');
const { createDailyForecast, simulateAdjustableExpenses } = require('../cashflow-collision-engine.js');

const base = {
  startDate: '2026-12-01',
  startingBalance: 1000,
  reserveBuffer: 300,
  horizonDays: 30,
  items: [
    { id: 'pay', name: 'Paycheck', type: 'income', amount: 900, nextDate: '2026-12-08', frequency: 'biweekly' },
    { id: 'rent', name: 'Rent', type: 'expense', amount: 850, nextDate: '2026-12-05', frequency: 'monthly' },
    { id: 'food', name: 'Daily essentials', type: 'expense', amount: 20, nextDate: '2026-12-01', frequency: 'daily', flexibility: 'adjustable' }
  ]
};

{
  const result = createDailyForecast(base);
  assert.equal(result.days.length, 30);
  assert.equal(result.days[0].closingBalance, 980);
  assert.equal(result.days[4].closingBalance, 50);
  assert.equal(result.summary.firstBreachDate, '2026-12-05');
  assert.equal(result.summary.lowestBalance, 10);
  assert.equal(result.summary.negativeDays, 0);
  assert.equal(result.summary.bufferBreachDays, 3);
  assert.equal(result.pressureWindows[0].startDate, '2026-12-05');
  assert.equal(result.pressureWindows[0].recoveryDate, '2026-12-08');
  assert.equal(result.collisionDates[0].date, '2026-12-05');
}

{
  const result = createDailyForecast({
    startDate: '2027-01-31', startingBalance: 500, reserveBuffer: 0, horizonDays: 60,
    items: [{ name: 'Monthly bill', type: 'expense', amount: 10, nextDate: '2027-01-31', frequency: 'monthly' }]
  });
  assert.deepEqual(result.days.filter(x => x.expenses).map(x => x.date), ['2027-01-31','2027-02-28','2027-03-31']);
}

{
  const result = createDailyForecast({
    startDate: '2028-01-31', startingBalance: 500, reserveBuffer: 0, horizonDays: 61,
    items: [{ name: 'Leap-year bill', type: 'expense', amount: 10, nextDate: '2028-01-31', frequency: 'monthly' }]
  });
  assert.deepEqual(result.days.filter(x => x.expenses).map(x => x.date), ['2028-01-31','2028-02-29','2028-03-31']);
}

{
  const result = createDailyForecast({
    startDate: '2026-12-01', startingBalance: 100, reserveBuffer: 0, horizonDays: 8,
    items: [{ name: 'One-time outflow', type: 'expense', amount: 150, nextDate: '2026-12-02', frequency: 'once' },
            { name: 'Paycheck', type: 'income', amount: 100, nextDate: '2026-12-07', frequency: 'once' }]
  });
  assert.equal(result.days[1].closingBalance, -50);
  assert.equal(result.days[6].closingBalance, 50);
  assert.equal(result.summary.negativeDays, 5);
  assert.equal(result.pressureWindows[0].recoveryDate, '2026-12-07');
}

{
  const result = simulateAdjustableExpenses(base, { reductionPercent: 50, delayDays: 2 });
  assert.equal(result.days[0].expenses, 0);
  assert.equal(result.days[0].closingBalance, 1000);
  assert.equal(result.days[2].expenses, 10);
}

for (const input of [
  { ...base, startDate: '2026-02-30' },
  { ...base, startingBalance: 'NaN' },
  { ...base, reserveBuffer: -1 },
  { ...base, horizonDays: 0 },
  { ...base, items: [{ name: 'Bad amount', type: 'expense', amount: 0, nextDate: '2026-12-02' }] },
  { ...base, items: [{ name: 'Sub-cent amount', type: 'expense', amount: 0.001, nextDate: '2026-12-02' }] },
  { ...base, items: 'not-an-array' },
  { ...base, items: [{ name: 'Bad date', type: 'expense', amount: 5, nextDate: '2026-13-01' }] },
  { ...base, items: [{ name: 'Bad frequency', type: 'expense', amount: 5, nextDate: '2026-12-02', frequency: 'yearly' }] }
]) assert.throws(() => createDailyForecast(input));

assert.throws(() => simulateAdjustableExpenses(base, { reductionPercent: 101 }));
assert.throws(() => simulateAdjustableExpenses(base, { delayDays: 8 }));

console.log('PASS: Cashflow Collision Radar engine known answers, recurrence, reserve windows, recovery and validation.');
