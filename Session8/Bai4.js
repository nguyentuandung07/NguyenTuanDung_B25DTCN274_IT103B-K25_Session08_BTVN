const players = [
  "Messi - Forward - 25",
  "Ronaldo - Forward - 30",
  "Neymar - Forward - 18",
  "De Bruyne - Midfielder - 8",
  "Kante - Midfielder - 2",
  "Van Dijk - Defender - 5",
  "Alisson - Goalkeeper - 0",
];

const getReversedNames = (players) => {
  return players.map((element) => {
    const [name, pos, number] = element.split(" - ");
    return name;
  });
};

array = getReversedNames(players);
console.log(array.reverse());
