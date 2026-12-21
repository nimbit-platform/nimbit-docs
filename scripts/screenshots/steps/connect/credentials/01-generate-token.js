// Connections tab › Secondary · Generate token: 1 year chosen, token generated.
// The secondary key of this thing is rotated after capture, so the token shown is dead.
const L = (en, de) => (lang === "de" ? de : en);
await p.waitForTimeout(2000);
await p.getByRole("button", { name: L(/Secondary · Generate token/, /Sekundär · Token generieren/) }).click();
await p.waitForTimeout(1500);
await p.getByRole("dialog").getByRole("button", { name: L("Generate token", "Token generieren") }).click();
await p.waitForTimeout(2500);
