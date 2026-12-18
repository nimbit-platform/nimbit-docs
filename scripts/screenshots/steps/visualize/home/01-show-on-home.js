// Edit bar of a dashboard with every widget pinned: the Show on Home menu open.
const L = (en, de) => (lang === "de" ? de : en);
await p.waitForTimeout(3000);
await p.getByRole("button", { name: L("Edit", "Bearbeiten"), exact: true }).click();
await p.waitForTimeout(1500);
await p.getByTestId("show-on-home").click();
await p.waitForTimeout(1000);
