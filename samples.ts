const day = 86400000;
const today = Date.UTC(2026, 11, 24);
const campaigns = ["Blackwater", "The Last Train", "Dunwich"].map(
  (name, color) => ({ name, color, created: today - day * (25 + color) }),
);
const users = [
  "Mira Ellis",
  "Theo Ward",
  "June Park",
  "Ada Bell",
  "Rin Moss",
  "Leon Shaw",
  "Max Flores",
  "Emi Reed",
].map((name, i) => ({
  name,
  username: name.split(" ")[0].toLowerCase(),
  table: campaigns[i % 3],
  active: i % 3 !== 2,
  rolls: [86, 62, 51, 49, 39, 28, 26, 18][i],
}));
const seriesHistory = Array.from({ length: 30 }, (_, i) => {
  const date = today - (29 - i) * day;
  const parts = campaigns.map((table) => ({
    id: table.name,
    table,
    rolls: Math.round(
      (1 + Math.sin(i * 17 + table.color * 7)) * ((i * 13 + 2) % 19),
    ),
  }));
  return {
    date,
    end: date,
    parts,
    people: 2 + (i % 7),
    rolls: parts.reduce((n, p) => n + p.rolls, 0),
  };
});
export { day, today, campaigns, users, seriesHistory };
