// Simulate tab: 15 min, every 10 s, temperature on Wave between 18 and 26.
const L = (en, de) => (lang === "de" ? de : en);
await p.getByRole("button", { name: L("More actions", "Weitere Aktionen") }).first().click();
await p.getByRole("menuitem", { name: L(/Simulate device/, /simulieren/i) }).click();
await p.waitForTimeout(1200);
const d = p.locator("[role=dialog]");
await d.getByRole("button", { name: "15 min", exact: true }).click();
await d.getByRole("combobox").last().click();
await p.getByRole("option", { name: L("Wave", "Welle") }).click();
const nums = d.locator("input[type=number], input[inputmode=decimal], input[inputmode=numeric]");
await nums.nth(0).fill("18");
await nums.nth(1).fill("26");
await p.waitForTimeout(600);
await d.locator("h2").first().click();
await p.waitForTimeout(300);
