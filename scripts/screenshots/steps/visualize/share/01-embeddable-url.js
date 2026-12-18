// More › Embed: the Embeddable url dialog.
const L = (en, de) => (lang === "de" ? de : en);
await p.waitForTimeout(3000);
await p.mouse.click(1878, 98);
await p.waitForTimeout(800);
await p.getByRole("menuitem", { name: L("Embed", "Einbetten") }).click();
await p.waitForTimeout(1500);
