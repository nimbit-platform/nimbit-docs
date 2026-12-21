// Schema tab › Interfaces: the Attach interface dialog with Temperature Sensing selected.
const L = (en, de) => (lang === "de" ? de : en);
await p.waitForTimeout(2500);
await p.getByRole("button", { name: L("Attach interface", "Interface anhängen") }).first().click();
await p.waitForTimeout(1500);
await p.getByRole("dialog").getByRole("combobox").first().click();
await p.waitForTimeout(1000);
await p.getByRole("option", { name: /Temperature Sensing/ }).first().click();
await p.waitForTimeout(1500);
