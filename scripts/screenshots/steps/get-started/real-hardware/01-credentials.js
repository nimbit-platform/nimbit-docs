// Connections tab › Secondary · Generate credentials: Basic authentication Username and Password.
// The secondary key of this thing is rotated after capture, so the values shown are dead.
const L = (en, de) => (lang === "de" ? de : en);
await p.waitForTimeout(2000);
await p.getByRole("button", { name: L(/Secondary · Generate credentials/, /Sekundär · Anmeldedaten generieren/) }).click();
await p.waitForTimeout(2500);
