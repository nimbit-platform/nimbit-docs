// The Viewer system role open, read-only.
await p.getByText("Viewer", { exact: true }).first().click();
await p.locator("[role=dialog]").waitFor();
await p.waitForTimeout(800);
