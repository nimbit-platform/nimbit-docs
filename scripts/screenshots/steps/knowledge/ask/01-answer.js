// A saved conversation: "Which things are in the Washing area?" answered with a table of six things, the steps line above it.
const L = (en, de) => (lang === "de" ? de : en);
const conversation = L("01a289c6-09cf-7baa-9e71-a00978a7e1cd", "01a289c6-09cf-7baa-9e71-a00978a7e1cd");
await p.goto(new URL(`?conversation=${conversation}`, p.url()).href);
await p.waitForTimeout(5000);
await p.mouse.move(1900, 1190);
await p.waitForTimeout(300);
