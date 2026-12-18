// Open the counter plan and scroll its editor up so the levels and the Preview timeline show.
await p.waitForTimeout(4000);
await p.getByText("Wartung nach Motorstunden").first().click();
await p.waitForTimeout(2000);
await p.getByText("Wartung nach Motorstunden").nth(1).evaluate((el) => el.scrollIntoView({ block: "start" }));
await p.mouse.wheel(0, -90);
await p.waitForTimeout(2000);
