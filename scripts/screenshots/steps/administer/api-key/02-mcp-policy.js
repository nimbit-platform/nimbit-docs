// Connected apps tab, MCP policy dialog: connections on, only selected toolsets, a few ticked.
const L = (en, de) => (lang === "de" ? de : en);
await p.getByRole("tab", { name: L("Connected apps", "Verbundene Apps") }).click();
await p.getByRole("button", { name: L("MCP policy", "MCP-Richtlinie") }).click();
const dialog = p.locator("[role=dialog]");
await dialog.locator("[role=radio]").nth(1).click();
await p.waitForTimeout(500);
const boxes = dialog.locator("[role=checkbox]:not([aria-disabled=true]):not([data-disabled])");
for (let i = 0; i < Math.min(3, await boxes.count()); i++) if ((await boxes.nth(i).getAttribute("aria-checked")) !== "true") await boxes.nth(i).click();
