// Open the On submit tab of the template.
await p.waitForTimeout(2500);
await p.getByText(lang === "de" ? /^Beim Absenden$/ : /^On submit$/).first().click();
await p.waitForTimeout(2500);
