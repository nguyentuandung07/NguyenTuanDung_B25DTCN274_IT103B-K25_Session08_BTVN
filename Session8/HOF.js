const sum = (firstNumber, secondNumber) => {
  return firstNumber + secondNumber;
};

let result = sum(10, 20);
console.log(result);

// HOF
function greet(name) {
  return `Hello ${name}`;
}

function processUserInput(callback) {
  const name = "RE";
  console.log(callback(name)); // <=> greet(name)
}

processUserInput(greet);

function multiplyBy(x) {
  return function (y) {
    return x * y;
  };
}

const double = multiplyBy(2);
console.log(double(5));
