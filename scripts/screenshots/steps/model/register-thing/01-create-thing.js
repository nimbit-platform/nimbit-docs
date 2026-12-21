// Create new thing drawer filled in: name, generated alternate ID, thing type Room sensor, organization and group.
const L = (en, de) => (lang === "de" ? de : en);
await p.getByRole("button", { name: L(/Create (new )?thing/i, /Thing (anlegen|erstellen)/i) }).first().click();
await p.waitForTimeout(1500);
const d = p.locator("[role=dialog]");
await d.locator("input[name=name]").fill("Meeting room 1");
await d.getByRole("button", { name: L("Generate", "Generieren") }).click();
await d.getByText(L("Select thing type", "Thing-Typ auswählen"), { exact: true }).click();
await p.waitForTimeout(800);
await p.keyboard.type("Room sensor");
await p.waitForTimeout(1200);
await p.getByRole("option", { name: /Room sensor/ }).first().click();
await p.waitForTimeout(800);
