const leapYears = function (year) {
  if (year % 100 == 0 && year % 400 !== 0) return false;
  else if (year % 4 == 0) return true;
  else {
    return false;
  }
};


/**
 * function isLeapYear(year) {
  const isDivisibleBy4 = year % 4 === 0;
  const isNotCentury = year % 100 !== 0;
  const isDivisibleBy400 = year % 400 === 0;

  return (isDivisibleBy4 && isNotCentury) || isDivisibleBy400;
}

 */
// Do not edit below this line
module.exports = leapYears;
