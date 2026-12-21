// Wall display: move the pointer so the full-screen button shows in the corner.
await p.waitForTimeout(10000);
await p.mouse.move(960, 600);
await p.mouse.move(1500, 900, { steps: 10 });
await p.waitForTimeout(1000);
return { hover: true };
