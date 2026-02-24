const players = [
  "Messi - Forward",
  "Ronaldo - Forward",
  "Neymar - Forward",
  "De Bruyne - Midfielder",
  "Kante - Midfielder",
  "Van Dijk - Defender",
  "Alisson - Goalkeeper",
];

const filterPlayersByPosition = (position, players) => {
  return players.filter((element) => {
    const [name, pos] = element.split(" - ");
    return pos.toUpperCase() === position.toUpperCase();
  });
};

console.log(filterPlayersByPosition("Midfielder", players));
console.log(filterPlayersByPosition("Forward", players));
