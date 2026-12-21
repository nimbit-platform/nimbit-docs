// KB-1 operating canvas in edit mode: the Lager NDE gauge's Data tab with the measure picker open.
const L = (en, de) => (lang === "de" ? de : en);
await p.waitForTimeout(5000);
await p.getByRole("button", { name: L("Edit canvas", "Canvas bearbeiten") }).click();
await p.waitForTimeout(4000);
await p.getByText("Lager NDE (°C)", { exact: true }).last().click();
await p.waitForTimeout(1500);
await p.getByRole("tab", { name: L("Data", "Daten") }).click();
await p.waitForTimeout(1000);
await p.getByText(/Kegelbrecher KB-1 ›/).first().click();
await p.waitForTimeout(2000);
// Keep the pointer on the picker so it stays open.
return { hover: true };
