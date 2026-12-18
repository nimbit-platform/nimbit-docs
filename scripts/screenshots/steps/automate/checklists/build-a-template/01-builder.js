// Select the Number field so its limits and the bar under them show on the right.
await p.waitForTimeout(2500);
await p.getByText("Spaltweite gemessen", { exact: true }).first().click();
await p.waitForTimeout(1500);
// Bring the limits and their bar into view in the field panel.
await p.getByText(lang === "de" ? /^Grenzwerte$/ : /^Limits$/).first().scrollIntoViewIfNeeded().catch(() => {});
await p.mouse.move(1660, 700);
await p.mouse.wheel(0, 300);
await p.waitForTimeout(1000);
