const add = function (num1, num2) {
  return num1 + num2;
};

const subtract = function (num1, num2) {
  return num1 - num2;
};

const sum = function (arr) {
  return arr.reduce((sum, num) => {
    return sum + num;
  }, 0);
};

const multiply = function (arr) {
  return arr.reduce((product, num) => {
    return product * num;
  }, 1);
};

const power = function (base, exp) {
  let num = 1;
  for (let i = 1; i <= exp; i++) {
    num = num * base;
  }
  return num;
};

const factorial = function (num) {
  let fact = 1;
  for (let i = 1; i <= num; i++) {
    fact = fact * i;
  }
  return fact;
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial,
};
