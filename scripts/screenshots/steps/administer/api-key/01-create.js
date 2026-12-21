// Create key dialog: name, the Read only preset (ocb:read ticked), the locked sensitive scope visible.
const L = (en, de) => (lang === "de" ? de : en);
await p.getByRole("button", { name: L("Create key", "Schlüssel erstellen") }).click();
const dialog = p.locator("[role=dialog]");
await dialog.locator("input:not([type=checkbox]):not([type=radio]):not([type=hidden])").first().fill("SAP PM sync");
await dialog.getByRole("button", { name: L("Read only", "Nur lesen") }).click();
await p.waitForTimeout(400);
