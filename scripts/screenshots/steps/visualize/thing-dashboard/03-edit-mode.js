// Edit mode after adding a second chart: Undo available, Discard and Save in the header.
const L = (en, de) => (lang === "de" ? de : en);
await p.getByRole("button", { name: L("Edit", "Bearbeiten"), exact: true }).click();
await p.waitForTimeout(1500);
await p.getByRole("button", { name: L("Add widget", "Widget hinzufügen") }).first().click();
await p.waitForTimeout(1500);
await p.locator("[role=dialog]").getByText(L("Chart", "Diagramm"), { exact: true }).first().click();
await p.waitForTimeout(1200);
await p.locator("[role=dialog]").getByText(L("Line", "Linie"), { exact: true }).first().click();
await p.waitForTimeout(2000);
await p.getByText(L("Add measure", /^(Messwert|Telemetrie) hinzufügen$/)).first().click();
await p.waitForTimeout(3000);
const L2 = (en, de) => (lang === "de" ? de : en);
await p.getByRole("button", { name: L2("Add to dashboard", "Zum Dashboard hinzufügen") }).click();
await p.waitForTimeout(2500);
