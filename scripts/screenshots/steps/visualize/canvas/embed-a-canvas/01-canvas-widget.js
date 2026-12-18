// The "Aufbereitung Übersicht" dashboard in edit mode: the floor-plan Canvas widget next to two chart widgets.
const L = (en, de) => (lang === "de" ? de : en);
await p.waitForTimeout(4000);
await p.getByRole("button", { name: L("Edit", "Bearbeiten"), exact: true }).click();
await p.waitForTimeout(3000);
await p.mouse.move(1900, 1190);
await p.waitForTimeout(500);
