// Creates an MQTT device gateway and leaves the drawer on its one-time credential.
// Each pass creates one gateway: delete them afterwards (the password dies with the gateway).
const L = (en, de) => (lang === "de" ? de : en);
await p.getByRole("button", { name: L("Add gateway", "Gateway hinzufügen") }).first().click();
const drawer = p.locator("[role=dialog]");
await drawer.getByText(L("MQTT device", "MQTT-Gerät"), { exact: true }).first().click();
await drawer.locator("input[type=text], input:not([type])").first().fill(L("Packaging line Flexy", "Verpackungslinie Flexy"));
await drawer.getByRole("button", { name: L("Add gateway", "Gateway hinzufügen") }).click();
await drawer.getByRole("button", { name: L("Download config", "Konfiguration herunterladen") }).waitFor({ timeout: 20_000 });
await p.waitForTimeout(800);
