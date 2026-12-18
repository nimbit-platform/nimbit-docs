const L = (en, de) => (lang === "de" ? de : en);
await p.getByRole("tab", { name: L("Connected apps", "Verbundene Apps") }).click();
await p.waitForTimeout(800);
