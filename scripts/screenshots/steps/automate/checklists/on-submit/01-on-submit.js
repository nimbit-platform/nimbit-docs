// The template's On submit tab.
const L = (en, de) => (lang === "de" ? de : en);
await p.getByRole("tab", { name: L("On submit", "Beim Absenden") }).click();
await p.waitForTimeout(1200);
