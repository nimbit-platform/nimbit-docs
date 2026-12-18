// KB-1 operating canvas in edit mode: the recipe button's Action tab (Run an action, Spaltweite 18 mm).
const L = (en, de) => (lang === "de" ? de : en);
await p.waitForTimeout(5000);
await p.getByRole("button", { name: L("Edit canvas", "Canvas bearbeiten") }).click();
await p.waitForTimeout(4000);
await p.getByText(/^Rezeptur Kies/).first().click();
await p.waitForTimeout(1500);
await p.getByRole("tab", { name: L("Action", "Aktion") }).click();
await p.waitForTimeout(1500);
