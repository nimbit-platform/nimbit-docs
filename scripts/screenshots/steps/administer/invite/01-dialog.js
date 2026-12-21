// Invite user drawer: two addresses, the Viewer role, one group with Read on.
const L = (en, de) => (lang === "de" ? de : en);
await p.getByRole("button", { name: L("Invite", "Einladen"), exact: true }).click();
const combo = (i) => p.locator('[role=dialog] input[role=combobox]').nth(i);
await combo(0).waitFor();
for (const email of ["k.vogt@demo.invalid", "j.brinkmann@demo.invalid"]) {
  await combo(0).click();
  await p.keyboard.type(email);
  await p.keyboard.press("Enter");
  await p.waitForTimeout(300);
}
await combo(1).click();
await p.getByRole("option", { name: "Viewer", exact: true }).click();
await p.keyboard.press("Escape");
await p.locator("[role=dialog] button[role=combobox]").first().click();
await p.getByRole("option", { name: "Instandhaltung", exact: true }).click();
// Close the group list by clicking the drawer's title, not Escape, which would close the drawer.
if (await p.getByRole("option").count()) await p.locator("[role=dialog] h2").first().click();
const read = p.locator("tr", { hasText: "Instandhaltung" }).locator("button[role=checkbox], input[type=checkbox]").first();
if (!(await read.isChecked().catch(() => false))) await read.click();
