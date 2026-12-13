import assert from "node:assert/strict";
import { parseAmount, euros, post, initialLedger, summarize, daysAgo } from "../utils/ledger.js";

for (const input of ["", "0", "-1", "3.411", "1e2", "1,23.5", "NaN"]) {
  assert.equal(parseAmount(input), 0);
}
assert.equal(parseAmount("12,3"), 1230);
assert.equal(parseAmount("12.03"), 1203);
assert.equal(euros(-123456), "−€1.234,56");
const start = { balance: 100, items: [] };
const deposit = { id: 1, cents: 25 };
const added = post(start, deposit);
assert.equal(added.balance, 125);
assert.equal(post(added, deposit), added);
assert.equal(post(added, { id: 2, cents: -126 }), added);
assert.equal(post(added, { id: 2, cents: -125 }).balance, 0);
assert.equal(start.items.length, 0);

const now = new Date(2026, 11, 13, 14).getTime();
const ledger = initialLedger(now);
const week = summarize(ledger.items, 7, now);
assert.equal(week.income, 34760);
assert.equal(week.spent, 3740);
assert.deepEqual(week.categories, [
  ["Study", 2590],
  ["Food", 1005],
  ["Travel", 145],
]);
assert.equal(summarize(ledger.items, 30, now).spent, 27090);
const transfer = { id: now, time: now, type: "Transfer", cents: -1000 };
assert.equal(summarize(post(ledger, transfer).items, 7, now).spent, 4740);
const first = daysAgo(now, 6).setHours(0, 0, 0, 0);
assert.equal(
  summarize(
    [
      { ...transfer, time: first },
      { ...transfer, time: first - 1 },
    ],
    7,
    now,
  ).spent,
  1000,
);
