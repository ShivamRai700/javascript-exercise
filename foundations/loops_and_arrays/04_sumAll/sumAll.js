const sumAll = function (num1, num2) {
  if (
    typeof num1 !== "number" ||
    typeof num2 !== "number" ||
    num1 < 0 ||
    num2 < 0 ||
    String(num1).includes(".") ||
    String(num2).includes(".")
  ) {
    return "ERROR";
  }

  let bigger = 0;
  let smaller = 0;
  let sum = 0;

  if (num1 > num2) {
    bigger = num1;
    smaller = num2;
  } else {
    bigger = num2;
    smaller = num1;
  }

  for (let i = smaller; i <= bigger; i++) {
    sum += i;
  }
  return sum;
};

// Do not edit below this line
module.exports = sumAll;
