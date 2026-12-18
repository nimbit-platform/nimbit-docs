// Version menu: Version 3 open, Version 2 live, Compare with… submenu showing the changes.
const L = (en, de) => (lang === "de" ? de : en);
const pickVersion = async (n) => {
  await p.mouse.click(520, 92);
  await p.waitForTimeout(1000);
  await p.getByText(`Version ${n}`, { exact: true }).first().click();
  await p.waitForTimeout(2500);
};
await p.waitForTimeout(5000);
await pickVersion(3);
const tryReading = p.getByText(L("Try a reading", "Messwert ausprobieren"));
if (await tryReading.isVisible().catch(() => false)) {
  await p.mouse.click(1858, 170);
  await p.waitForTimeout(1000);
}
await p.mouse.click(520, 92);
await p.waitForTimeout(1000);
await p.getByText(L(/^Compare with/, /^Vergleichen mit/)).hover();
await p.waitForTimeout(800);
await p.keyboard.press("ArrowRight");
await p.waitForTimeout(1500);
// The submenu closes when the pointer leaves it: keep the pointer here.
return { hover: true };
