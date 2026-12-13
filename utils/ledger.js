export function parseAmount(input) {
  const match = /^(\d{1,7})(?:[.,](\d{1,2}))?$/.exec(input.trim());
  if (!match) return 0;
  return Number(match[1]) * 100 + Number((match[2] || "").padEnd(2, "0"));
}

export function euros(cents) {
  const digits = Math.abs(cents);
  const whole = String(Math.floor(digits / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return (cents < 0 ? "−" : "") + "€" + whole + "," + String(digits % 100).padStart(2, "0");
}

export function post(state, entry) {
  if (
    !Number.isSafeInteger(entry.cents) ||
    !entry.cents ||
    !Number.isSafeInteger(state.balance + entry.cents) ||
    state.balance + entry.cents < 0 ||
    state.items.some((item) => item.id === entry.id)
  )
    return state;
  return { balance: state.balance + entry.cents, items: [entry, ...state.items] };
}

// Local dates keep calendar boundaries correct through daylight saving changes.
export function daysAgo(now, days) {
  const date = new Date(now);
  date.setDate(date.getDate() - days);
  return date;
}

export function initialLedger(now = Date.now()) {
  const entries = [
    ["Campus café", -360, "Food", 0],
    ["Student grant", 32500, "Income", 1],
    ["IPB bookstore", -2390, "Study", 2],
    ["City bus", -145, "Travel", 3],
    ["Laxmi Aryal", 2260, "Income", 4],
    ["Library printing", -200, "Study", 5],
    ["Campus café", -645, "Food", 5],
    ["Residence fee", -18500, "Housing", 9],
    ["Train ticket", -1570, "Travel", 12],
    ["Grocery market", -3280, "Food", 15],
  ];
  return {
    balance: 124075,
    items: entries.map(([name, cents, type, days], index) => ({
      name,
      cents,
      type,
      id: "sample-" + index,
      time: daysAgo(now, days).getTime(),
    })),
  };
}

export function summarize(items, days, now = Date.now()) {
  const start = daysAgo(now, days - 1);
  start.setHours(0, 0, 0, 0);
  const categories = {};
  let income = 0;
  let spent = 0;
  for (const { time, cents, type } of items) {
    if (time < start || time > now) continue;
    if (cents > 0) income += cents;
    else {
      spent -= cents;
      categories[type] = (categories[type] || 0) - cents;
    }
  }
  return { income, spent, categories: Object.entries(categories).sort((a, b) => b[1] - a[1]) };
}
