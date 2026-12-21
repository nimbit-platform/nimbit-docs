const L = (en, de) => (lang === "de" ? de : en);
// Open the site in the hierarchy tree: click the chevron left of its row (the leftmost match).
const expand = async (name) => {
  const rows = p.getByText(name);
  let best = null;
  for (let i = 0; i < (await rows.count()); i++) {
    const box = await rows.nth(i).boundingBox();
    if (box && box.width > 0 && (!best || box.x < best.x)) best = box;
  }
  if (best) await p.mouse.click(best.x - 50, best.y + best.height / 2);
  await p.waitForTimeout(1500);
};
await expand("Weserbogen gravel works");
await expand("Weserbogen plant");
// The site's ⋯ menu, which offers Add level below.
await p.getByRole("button", { name: L("More actions", "Weitere Aktionen") }).first().click();
await p.waitForTimeout(800);
