// The Schema tab of the thing type (the tab row sits near the top), Measures pane.
const tabs = p.getByText("Schema", { exact: true });
for (let i = 0; i < (await tabs.count()); i++) {
  const box = await tabs.nth(i).boundingBox();
  if (box && box.y > 150 && box.y < 450) { await tabs.nth(i).click(); break; }
}
await p.waitForTimeout(1500);
