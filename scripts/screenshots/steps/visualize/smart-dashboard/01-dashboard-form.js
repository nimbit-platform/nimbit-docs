// New Smart dashboard form: name, one interface, the compatibility preview, Tenant dashboard.
const L = (en, de) => (lang === "de" ? de : en);
await p.getByRole("button", { name: L("New dashboard", "Neues Dashboard") }).click();
await p.waitForTimeout(1000);
await p.getByText(L("From interfaces", "Aus Interfaces")).first().click();
await p.waitForTimeout(2000);
const sheet = p.getByRole("dialog");
await sheet.locator("input").first().fill(L("Drive overview", "Antriebsübersicht"));
await sheet.getByPlaceholder(L(/interface/i, /Schnittstellen/)).click();
await p.waitForTimeout(800);
await p.keyboard.type("drive_motor");
await p.waitForTimeout(1200);
await p.getByText("Antrieb", { exact: true }).last().click();
await p.waitForTimeout(800);
await sheet.getByText(L("Required interfaces", "Erforderliche Schnittstellen")).first().click().catch(() => {});
await p.waitForTimeout(2500);
