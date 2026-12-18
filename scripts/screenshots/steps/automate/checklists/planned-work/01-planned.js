// Check the two overdue rows (index 0 is the group's select-all box) so "Assign selected (2)" shows.
await p.waitForTimeout(4000);
const boxes = p.getByRole("checkbox");
await boxes.nth(1).click();
await p.waitForTimeout(300);
await boxes.nth(2).click();
await p.waitForTimeout(800);
// Drop the focus ring on the last box.
await p.locator("body").click({ position: { x: 1500, y: 1000 } });
await p.waitForTimeout(500);
