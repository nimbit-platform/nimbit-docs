// Link review, Open tab: three SAP equipment records; the sheet for "Hydrozyklon HZ 1" shows its candidate device.
const L = (en, de) => (lang === "de" ? de : en);
await p.waitForTimeout(5000);
const row = p.getByRole("row").filter({ hasText: "Hydrozyklon HZ 1" }).first();
await row.getByRole("button", { name: L(/^Review$/, /^Prüfen$/) }).click();
await p.waitForTimeout(2500);
await p.mouse.move(1900, 1190);
await p.waitForTimeout(300);
