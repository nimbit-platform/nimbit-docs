// Last 7 days of changes to things, thing types, roles, API keys and tenant settings.
// Users and invitations stay out: their rows name people.
const L = (en, de) => (lang === "de" ? de : en);
await p.waitForTimeout(4000);
await p.getByPlaceholder(L(/^Resource/, /^Ressource/)).click();
await p.waitForTimeout(1000);
for (const [en, de] of [["Things", "Things"], ["Thing Types", "Thing Typen"], ["Roles", "Rollen"], ["API keys", "API-Schlüssel"], ["Tenant", "Tenant"]]) {
  await p.getByRole("option", { name: L(en, de), exact: true }).click();
  await p.waitForTimeout(400);
}
await p.keyboard.press("Escape");
await p.waitForTimeout(800);
await p.getByText(L("Last 30 Days", "Letzte 30 Tage")).click();
await p.waitForTimeout(800);
await p.getByRole("option", { name: L(/^Last 7 days$/i, /^Letzten 7 Tage$/i) }).click();
await p.waitForTimeout(3000);
