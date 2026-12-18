// Geofences › New geofence: a circle drawn around the works, Applies to Tags with one tag, Active.
const L = (en, de) => (lang === "de" ? de : en);
await p.waitForTimeout(4000);
await p.getByRole("button", { name: L(/Create first geofence/, /Erstes Geofence|Ersten Geofence|Geofence erstellen/) }).click();
await p.waitForTimeout(1500);
await p.mouse.click(436, 288);
await p.keyboard.type(L("Weserbogen works", "Kieswerk Weserbogen"));
await p.mouse.click(333, 478);
await p.waitForTimeout(800);
// Click the centre (the works, south-west of Hameln), then the edge.
await p.mouse.click(990, 628);
await p.waitForTimeout(600);
await p.mouse.move(1060, 628, { steps: 5 });
await p.mouse.click(1060, 628);
await p.waitForTimeout(1000);
await p.mouse.click(436, 908);
await p.keyboard.type("Förderband");
await p.waitForTimeout(1200);
await p.keyboard.press("Enter");
await p.waitForTimeout(1500);
