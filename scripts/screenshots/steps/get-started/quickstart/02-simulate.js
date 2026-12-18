// More actions › Simulate device…: 15 min, every 10 s, temperature on Random from 15 to 35.
const L = (en, de) => (lang === "de" ? de : en);
await p.getByRole("button", { name: L("More actions", "Weitere Aktionen") }).first().click();
await p.getByRole("menuitem", { name: L(/Simulate device/, /simulieren/i) }).click();
await p.waitForTimeout(1200);
const d = p.locator("[role=dialog]");
await d.getByRole("button", { name: "15 min", exact: true }).click();
await d.getByRole("combobox").last().click();
await p.getByRole("option", { name: L("Random", "Zufällig") }).click();
await p.waitForTimeout(600);
await d.locator("h2").first().click();
await p.waitForTimeout(300);
