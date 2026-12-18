// Select the Number field "Spaltweite gemessen", so the right panel shows its limits.
await p.getByText("Spaltweite gemessen", { exact: true }).first().click();
await p.waitForTimeout(1000);
await p.getByText("Limits", { exact: true }).first().scrollIntoViewIfNeeded();
await p.waitForTimeout(500);
