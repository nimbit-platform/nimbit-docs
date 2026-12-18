// Start Brecher-Inspektion on the crusher, switch to Steps, answer the first two fields and leave the
// bearing check on Not OK with a note and a photo.
const L = (en, de) => (lang === "de" ? de : en);
// A draft left here by an earlier capture would be resumed: discard it (not the planned work's draft) first.
const auth = await new Promise((resolve) => {
  const t = setTimeout(() => resolve(null), 20000);
  p.on("request", (r) => {
    const h = r.headers().authorization;
    if (h?.startsWith("Bearer ") && r.url().includes("/ocb/")) { clearTimeout(t); resolve(h); }
  });
  p.reload().catch(() => {});
});
if (auth) {
  const thingId = new URL(p.url()).pathname.split("/").pop();
  await p.evaluate(async ([a, thing]) => {
    const base = location.origin + "/ocb/rest/v2";
    const res = await fetch(base + "/checklist-runs?limit=50&status=draft", { headers: { authorization: a } });
    const runs = (await res.json()).data ?? [];
    for (const r of runs) {
      if (r.thingId === thing && r.templateName === "Brecher-Inspektion" && !r.incidentId) {
        await fetch(base + "/checklist-runs/" + r.id + "/discard", { method: "POST", headers: { authorization: a, "content-type": "application/json" }, body: "{}" });
      }
    }
  }, [auth, thingId]);
  await p.reload();
}
await p.waitForTimeout(4000);
await p.getByRole("button", { name: L(/Start a check/, /Prüfung starten/) }).click();
await p.waitForTimeout(800);
await p.getByRole("menuitem", { name: /Brecher-Inspektion/ }).first().click();
await p.waitForTimeout(2500);
const d = p.getByRole("dialog");
await d.getByText(L(/^Steps$/, /^Schritte$/)).click();
await p.waitForTimeout(1200);
const next = () => d.getByRole("button", { name: L(/^Next/, /^Weiter/) }).click();
const back = d.getByRole("button", { name: L(/Back/, /Zurück/) });
// A run already started here is resumed where it was left: go back to the first step.
for (let i = 0; i < 8 && (await back.isEnabled().catch(() => false)); i++) {
  await back.click();
  await p.waitForTimeout(400);
}
const progress = (await d.getByText(L(/answered/, /beantwortet/)).first().textContent().catch(() => "")) ?? "";
const fresh = /^\s*0\b/.test(progress);
if (fresh) await d.getByText(L(/^OK$/, /^In Ordnung$/)).first().click();
// A pass/fail answer moves on by itself after a moment; only press Next if it has not.
await p.waitForTimeout(2000);
if (await d.getByText(L(/^Step 1 of/, /^Schritt 1 von/)).isVisible().catch(() => false)) await next();
await p.waitForTimeout(800);
await d.locator("input[inputmode=decimal], input[type=number], input[type=text]").first().fill("14");
await p.waitForTimeout(500);
await next();
await p.waitForTimeout(800);
if (fresh) await d.getByText(L(/^Not OK$/, /^Nicht in Ordnung$/)).first().click();
await p.waitForTimeout(800);
const note = d.locator("textarea").first();
if (!(await note.isVisible().catch(() => false))) await d.getByText(L("Add note", "Notiz hinzufügen")).first().click();
await note.fill(L("Drive-side bearing hums and runs warm. Grease nipple dry.", "Lager Antriebsseite brummt und läuft warm. Schmiernippel trocken."));
await p.waitForTimeout(500);
if (!(await d.getByText(L(/file attached/, /angehängt/)).first().isVisible().catch(() => false))) {
  const chooser = p.waitForEvent("filechooser");
  await d.getByText(L("Add photo", "Foto hinzufügen")).first().click();
  await (await chooser).setFiles("scripts/screenshots/assets/bearing-photo.jpg");
}
await p.waitForTimeout(4000);
await p.mouse.move(1880, 1150);
await p.waitForTimeout(800);
