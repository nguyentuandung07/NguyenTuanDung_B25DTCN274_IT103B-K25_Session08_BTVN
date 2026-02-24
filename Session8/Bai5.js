const players = [
  "Messi - Forward - 25 - 15",
  "Ronaldo - Forward - 30 - 10",
  "Neymar - Forward - 18 - 20",
  "De Bruyne - Midfielder - 8 - 25",
  "Kante - Midfielder - 2 - 5",
  "Van Dijk - Defender - 5 - 3",
  "Alisson - Goalkeeper - 0 - 1",
];

const reportTopPerformers = (minPerformance, players) => {
  const parsePlayer = (str) => {
    const [name, pos, goal, assist] = str.split(" - ");
    const performance = +goal + +assist;
    return { name, performance };
  };

  const topPerformers = players
    .map(parsePlayer)
    .filter(({ performance }) => performance >= minPerformance);

  const totalPerformance = topPerformers.reduce(
    (sum, { performance }) => sum + performance,
    0,
  );

  const report = topPerformers
    .map(({ name, performance }) => `${name}: ${performance}`)
    .join("\n");

  return `${report}\nTổng Hiệu Suất: ${totalPerformance}`;
};

console.log(reportTopPerformers(30, players));
