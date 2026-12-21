// The thing's Action history tab.
const L = (en, de) => (lang === "de" ? de : en);
await p.getByRole("button", { name: L("Action history", "Aktionsverlauf"), exact: true }).click();
await p.waitForTimeout(1500);
await p.getByText(/Kegelbrecher starten/).nth(1).waitFor({ timeout: 20_000 }).catch(() => {});
await p.waitForTimeout(2000);
