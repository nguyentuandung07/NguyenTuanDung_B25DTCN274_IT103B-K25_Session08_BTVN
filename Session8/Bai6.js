const players = [
  "Messi - Forward - 25 - 15 - 34",
  "Ronaldo - Forward - 30 - 10 - 38",
  "Neymar - Forward - 18 - 20 - 32",
  "De Bruyne - Midfielder - 8 - 25 - 35",
  "Kante - Midfielder - 2 - 5 - 36",
  "Van Dijk - Defender - 5 - 3 - 33",
  "Alisson - Goalkeeper - 0 - 1 - 37",
];

const reportByPosition = (players, minGoals = -Infinity) => {
  const grouped = players
    .map((p) => {
      const [name, pos, goal, assist, total] = p.split(" - ");
      return { name, pos, goal: +goal, assist: +assist, total: +total };
    })
    // .filter((p) => p.goal >= minGoals)
    .reduce((acc, p) => {
      if (!acc[p.pos]) acc[p.pos] = [];
      acc[p.pos].push(p);
      return acc;
    }, {});

  console.log("BÁO CÁO HIỆU SUẤT THEO VỊ TRÍ\n");

  let totalGoals = 0;
  for (const pos in grouped) {
    const players = grouped[pos];
    const count = players.length;
    const goals = players.reduce((sum, p) => sum + p.goal, 0);
    const assists = players.reduce((sum, p) => sum + p.assist, 0);
    const matches = players.reduce((sum, p) => sum + p.total, 0);
    const performance = ((goals + assists) / matches).toFixed(2);

    totalGoals += goals;

    console.log(
      `${pos}:\n- Số cầu thủ: ${count}\n- Tổng bàn thắng: ${goals}\n- Tổng kiến tạo: ${assists}\n- Tổng số trận: ${matches}\n- Trung bình hiệu suất/trận: ${performance}\n`,
    );
  }

  console.log("------------------------");
  console.log(`Tổng bàn thắng toàn đội : ${totalGoals}`);
};

reportByPosition(players);
