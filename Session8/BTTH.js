const squads = [
  ["Nguyen Van A", 10, "FW"],
  ["Tran Van B", 5, "MF"],
  ["Le Van C", 2, "DF"],
  ["Pham Van D", 12, "FW"],
  ["Hoang Van E", 0, "GK"],
  ["Dang Van F", 7, "MF"],
];

// Case 1
const viewListSquads = (squads) => {
  return squads.map((element) => {
    // Destructuring
    const [name, goals, postion] = element;
    return `${name} (${postion}): ${goals} bàn thắng`;
  });
};
console.log(viewListSquads(squads));

//Case 2
const findPlayer = (squads, name) => {
  return squads.find((element) => {
    const [namePlayer, goals, postion] = element;
    if (namePlayer.toUpperCase() === name.toUpperCase())
      return `${name} (${postion}): ${goals} bàn thắng`;
  });
};

if (findPlayer(squads, "Nguyen Van a"))
  console.log(findPlayer(squads, "Nguyen Van a"));
else console.log(`Không tìm thấy cầu thủ này`);

//Case 3
const filterPosition = (squads, postion) => {
  if (postion in ["FW", "MF", "DF", "GK"]) {
    console.log(` Vị trí không hợp lệ`);
    return;
  } else {
    return squads.filter((element) => {
      const [name, goals, postionName] = element;
      return postionName.toUpperCase() === postion.toUpperCase();
    });
  }
};

console.log(filterPosition(squads, "FW"));

//Case 4
const totalGoals = (squads) => {
  return squads.reduce((acc, aur) => {
    const goalOfPlayer = aur[1];
    return acc + goalOfPlayer;
  }, 0);
};
console.log(totalGoals(squads));

//Case 5
const checkPlayer = (squads) => {
  return squads.some((element) => {
    const goalOfPlayer = element[1];
    return goalOfPlayer <= 0;
  });
};
console.log(checkPlayer(squads));
