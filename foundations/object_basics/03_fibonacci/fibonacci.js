const fibonacci = function (num) {
  if (!Number.isInteger(num) || num <= 0) return `OOPS`;

  if (num == 1 || num == 2) return 1;

  let num1 = 1;
  let num2 = 1;

  for (let i = 3; i <= num; i++) {
    let temp = num2;
    num2 = num1 + num2;
    num1 = temp;
  }

  return num2;
};

// Do not edit below this line
module.exports = fibonacci;
