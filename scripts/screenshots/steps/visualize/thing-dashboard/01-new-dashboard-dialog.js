// Dashboards › New dashboard: the dialog asks what the dashboard should show.
const L = (en, de) => (lang === "de" ? de : en);
await p.getByRole("button", { name: L(/New dashboard/i, /Neues Dashboard/i) }).first().click();
await p.waitForTimeout(1500);
