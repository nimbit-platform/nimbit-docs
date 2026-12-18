// Thing page with the Messages sheet open on Received: a few live messages, the oldest expanded.
await p.waitForTimeout(2500);
await p.mouse.click(1800, 1168);
await p.waitForTimeout(32000);
const box = await p.getByText(/^temperature /).last().boundingBox();
await p.mouse.click(1813, box.y + box.height / 2);
await p.waitForTimeout(1500);
