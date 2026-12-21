// Scroll the Stability card to the top so Stability and Buffer are both in view.
const L = (en, de) => (lang === "de" ? de : en);
await p.waitForTimeout(2000);
await p.getByText(L("Stability", "Stabilität"), { exact: true }).first().evaluate((e) => e.scrollIntoView({ block: "start" }));
await p.waitForTimeout(800);
