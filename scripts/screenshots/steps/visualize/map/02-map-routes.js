const L = (en, de) => (lang === "de" ? de : en);
// Window and stops come from the URL; the two wheel loaders carry a week of GPS tracks.
const u = new URL(p.url());
u.search = "?mode=routes&from=now-7d&to=now&stops=true";
await p.goto(u.toString(), { waitUntil: "load" });
await p.waitForTimeout(5000);
const reset = p.getByRole("button", { name: L("Reset", "Zurücksetzen") });
if (await reset.isVisible().catch(() => false)) { await reset.click(); await p.waitForTimeout(1500); }
for (const n of ["Radlader RL-1", "Radlader RL-2"]) {
  await p.getByRole("button").filter({ hasText: n }).last().click();
  await p.waitForTimeout(1500);
}
await p.waitForTimeout(3000);
await p.getByRole("button", { name: L("Fit to routes", "An Routen anpassen") }).click();
await p.waitForTimeout(4000);
