// Active alarms of the docs gateway "Hall 3 line controller" (older test alarms of a deleted gateway stay in the
// tenant, so filter by gateway), with the crusher's unacknowledged alarm open in its sheet.
const gateway = "01a29816-c9e6-73a4-958b-4ccede168f43";
await p.goto(`${new URL(p.url()).origin}/${lang}/monitor/alarms?alarmGateway=${gateway}`, { waitUntil: "load" });
await p.waitForLoadState("networkidle", { timeout: 15_000 }).catch(() => {});
await p.getByText("Bearing temperature high", { exact: true }).first().click();
await p.locator("[role=dialog]").waitFor();
await p.waitForTimeout(2500);
