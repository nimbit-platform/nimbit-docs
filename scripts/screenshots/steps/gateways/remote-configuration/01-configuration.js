// Select the newest Box version awaiting approval and compare it against the desired version,
// so Changes shows the one sampling interval changed on the box.
await p.locator('[data-gateway-config-source="box"]').first().click();
await p.locator("[data-gateway-config-compare-desired]").click();
await p.locator('[data-gateway-config-diff="desired"] table').waitFor();
await p.waitForTimeout(1500);
