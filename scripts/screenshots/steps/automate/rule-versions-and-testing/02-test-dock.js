// Test dock on the live Version 2: the Live check of Meeting room 1 against the published rule.
const L = (en, de) => (lang === "de" ? de : en);
await p.waitForTimeout(5000);
await p.mouse.click(520, 92);
await p.waitForTimeout(1000);
await p.getByText("Version 2", { exact: true }).first().click();
await p.waitForTimeout(2500);
if (await p.getByText(L("Try a reading", "Messwert ausprobieren")).isVisible().catch(() => false)) {
  await p.mouse.click(1858, 170);
  await p.waitForTimeout(1000);
}
await p.getByText(L("Test", "Testen"), { exact: true }).last().click();
await p.waitForTimeout(2000);
await p.getByRole("button", { name: L("Check against the published rule", "Mit der veröffentlichten Regel prüfen") }).click();
await p.waitForTimeout(5000);
