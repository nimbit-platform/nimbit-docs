// KB-1 operating canvas in edit mode: the Lager NDE gauge's States tab (> 80 high/Alarm, otherwise normal).
const L = (en, de) => (lang === "de" ? de : en);
await p.waitForTimeout(5000);
await p.getByRole("button", { name: L("Edit canvas", "Canvas bearbeiten") }).click();
await p.waitForTimeout(4000);
await p.getByText("Lager NDE (°C)", { exact: true }).last().click();
await p.waitForTimeout(1500);
await p.getByRole("tab", { name: L("States", "Zustände") }).click();
await p.waitForTimeout(1500);
