const L = (en, de) => (lang === "de" ? de : en);
await p.waitForTimeout(2500);
const send = p.getByText(L("Send test request", "Testanfrage senden"));
if (!(await send.isVisible().catch(() => false))) {
  await p.getByText("POST httpbin.org/post").first().click();
  await p.waitForTimeout(2000);
}
await p.getByRole("tab", { name: L(/^Body/, /^Body|^Inhalt/) }).click();
await p.waitForTimeout(600);
await send.click();
await p.waitForTimeout(800);
await p.getByRole("button", { name: L("Send test", "Test senden") }).click();
await p.waitForTimeout(6000);
