const playerNames = [
  "Messi",
  "Ronaldo",
  "Neymar",
  "De Bruyne",
  "Kante",
  "Van Dijk",
  "Alisson",
];

const getUpperNames = (playerNames) => {
  return playerNames.map((element) => element.toUpperCase());
};

console.log(getUpperNames(playerNames));
