// Creates a Periscope gateway and leaves the drawer on its one-time onboarding code and enroll command.
// Gateway names are unique: first remove the one an earlier pass created (its code dies with it).
// After the last pass, delete the gateway so the code in the picture never works.
const L = (en, de) => (lang === "de" ? de : en);
const name = L("Hall 3 line controller", "Halle 3 Liniensteuerung");
const authReq = p.waitForRequest((r) => r.url().includes("/ocb/") && !!r.headers().authorization, { timeout: 30_000 });
await p.reload({ waitUntil: "load" });
const auth = (await authReq).headers().authorization;
await p.evaluate(async ([auth, name]) => {
  const list = await (await fetch("/ocb/rest/v2/gateways", { headers: { authorization: auth } })).json();
  for (const g of list.items.filter((g) => g.name === name)) await fetch(`/ocb/rest/v2/gateways/${g.id}`, { method: "DELETE", headers: { authorization: auth } });
}, [auth, name]);
await p.reload({ waitUntil: "load" });
await p.waitForLoadState("networkidle", { timeout: 15_000 }).catch(() => {});
await p.getByRole("button", { name: L("Add gateway", "Gateway hinzufügen") }).first().click();
const drawer = p.locator("[role=dialog]");
await drawer.getByText("Periscope", { exact: true }).first().click();
await drawer.locator("input[type=text], input:not([type])").first().fill(name);
await drawer.getByRole("button", { name: L("Add gateway", "Gateway hinzufügen") }).click();
// Wait for the result itself: the type card above also mentions "the onboarding code".
await drawer.getByText(L("Command to run on the gateway", "Befehl zum Ausführen auf dem Gateway"), { exact: true }).waitFor({ timeout: 20_000 });
await p.waitForTimeout(800);
