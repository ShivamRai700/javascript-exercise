const removeFromArray = function (arr, ...other) {
  for (let i = 0; i < other.length; i++) {
    if (!arr.includes(other[i])) {
      continue;
    }
    arr = remove(arr, other[i]);
  }
  return arr;
};

function remove(arr, other) {
  for (let i = 0; i < arr.length; i++) {
    if (arr.includes(other)) {
      let index = arr.indexOf(other);
      arr.splice(index, 1);
    }
  }

  return arr;
}

// Do not edit below this line
module.exports = removeFromArray;
