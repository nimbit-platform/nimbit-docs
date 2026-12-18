// Sources › New connector, type OData, filled in up to the Read service button.
const L = (en, de) => (lang === "de" ? de : en);
await p.waitForTimeout(2500);
await p.getByRole("button", { name: L(/New connector/, /Neuer Connector/) }).first().click();
await p.waitForTimeout(1500);
await p.getByRole("combobox").first().click();
await p.waitForTimeout(700);
await p.getByRole("option", { name: /OData/ }).click();
await p.waitForTimeout(1200);
await p.getByPlaceholder(L("e.g. plant-a-mqtt", "z. B. plant-a-mqtt")).fill("sap-equipment");
await p.getByPlaceholder(L("e.g. sap-pm", "z. B. sap-pm")).fill("sap-pm");
await p.getByPlaceholder(/my-s4\.example\.com/).fill("https://s4.example.com/sap/opu/odata/sap/API_EQUIPMENT");
await p.getByPlaceholder("Equipment", { exact: true }).fill("Equipment");
await p.getByPlaceholder("LastChangeDateTime", { exact: true }).fill("LastChangeDateTime");
await p.mouse.click(910, 957);
await p.keyboard.type("IOT_READER");
await p.mouse.click(910, 196);
await p.waitForTimeout(800);
