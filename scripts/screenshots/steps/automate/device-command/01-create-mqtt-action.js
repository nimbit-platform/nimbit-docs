// Thing type › Actions › Add Action › MQTT message: name, sub-topic and JSON payload filled in.
const L = (en, de) => (lang === "de" ? de : en);
await p.waitForTimeout(2500);
await p.getByRole("button", { name: L(/Add Action/, /Aktion hinzufügen/) }).click();
await p.waitForTimeout(1000);
await p.getByRole("menuitem", { name: L("MQTT message", "MQTT-Nachricht") }).click();
await p.waitForTimeout(1500);
await p.mouse.click(1530, 42);
await p.waitForTimeout(500);
await p.keyboard.press("ControlOrMeta+a");
await p.keyboard.type(L("Restart drive", "Antrieb neu starten"));
await p.keyboard.press("Enter");
await p.waitForTimeout(500);
await p.mouse.click(1620, 189);
await p.keyboard.type("restart");
await p.mouse.click(1620, 392);
await p.waitForTimeout(400);
// The editor closes the brace and indents by itself.
await p.keyboard.type('{\n  "command": "restart",\n"delay_s": 5');
await p.waitForTimeout(500);
await p.mouse.click(1620, 800);
await p.waitForTimeout(800);
