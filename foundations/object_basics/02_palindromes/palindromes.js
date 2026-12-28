const palindromes = function (str) {
  let text = [...str]
    .filter((char) => {
      const isUpper = char >= "A" && char <= "Z";
      const isLower = char >= "a" && char <= "z";
      const isNumber = char >= "0" && char <= "9";
      return isUpper || isLower || isNumber;
    })
    .reverse()
    .join("")
    .toLowerCase();

  let cleaned = [...str]
    .filter((char) => {
      const isUpper = char >= "A" && char <= "Z";
      const isLower = char >= "a" && char <= "z";
      const isNumber = char >= "0" && char <= "9";
      return isUpper || isLower || isNumber;
    })
    .join("")
    .toLowerCase();
  return cleaned === text;
};

console.log(palindromes("A car, a man, a maraca."));
// Do not edit below this line
module.exports = palindromes;
