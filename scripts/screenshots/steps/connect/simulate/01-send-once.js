// More actions › Send data, Send once tab, every measure ticked and pre-filled from the last reading.
const L = (en, de) => (lang === "de" ? de : en);
await p.getByRole("button", { name: L("More actions", "Weitere Aktionen") }).first().click();
await p.getByRole("menuitem", { name: L("Send data", "Daten senden") }).click();
await p.waitForTimeout(1200);
const d = p.locator("[role=dialog]");
await d.getByText(L("Send once", "Einmal senden"), { exact: true }).click();
await p.waitForTimeout(800);
