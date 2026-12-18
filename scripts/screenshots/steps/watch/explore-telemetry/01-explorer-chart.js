// Explorer: one chart for Meeting room 1, temperature, avg, last hour.
const L=(en,de)=>(lang==="de"?de:en);
await p.getByRole("button",{name:L("Add Chart","Diagramm hinzufügen")}).first().click();
await p.waitForTimeout(1500);
await p.mouse.click(546,265); await p.waitForTimeout(800);
await p.keyboard.type("Room"); await p.waitForTimeout(1000);
await p.getByRole("option",{name:/Room sensor|room_sensor/}).first().click(); await p.waitForTimeout(1500);
await p.mouse.click(934,265); await p.waitForTimeout(800);
await p.keyboard.type("Meeting"); await p.waitForTimeout(1000);
await p.getByRole("option",{name:/Meeting room 1/}).first().click(); await p.waitForTimeout(1500);
await p.mouse.click(1321,265); await p.waitForTimeout(1000);
await p.getByRole("option",{name:/emperat/}).first().click(); await p.waitForTimeout(1000);
await p.getByRole("button",{name:/^Run$|^Ausführen$/}).first().click().catch(()=>{});
await p.waitForTimeout(3000);
await p.mouse.click(1100,900); await p.waitForTimeout(500);
