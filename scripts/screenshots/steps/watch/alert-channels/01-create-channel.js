// Create channel drawer: Microsoft Teams, Automatic routing on, Minimum severity Warning.
const L = (en, de) => (lang === "de" ? de : en);
await p.waitForTimeout(2000);
await p.getByRole("button", { name: L("Create channel", "Kanal erstellen") }).first().click();
await p.waitForTimeout(1500);
const d = p.getByRole("dialog");
await d.locator("input[type=text], input:not([type])").first().fill(L("Maintenance team", "Instandhaltung"));
await d.getByRole("combobox").first().click();
await p.waitForTimeout(600);
await p.getByRole("option", { name: /Teams/ }).click();
await p.waitForTimeout(800);
await d.getByRole("switch").nth(1).click();
await p.waitForTimeout(1200);
await d.getByText(L("Warning", "Warnung"), { exact: true }).click();
await d.getByPlaceholder(/^https:/).fill("https://example.webhook.office.com/workflows/maintenance");
await d.getByText(L("Configuration", "Konfiguration"), { exact: true }).click();
await p.waitForTimeout(800);
