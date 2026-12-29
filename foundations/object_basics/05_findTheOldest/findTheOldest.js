//-------------------------Trial 1 : Correct ------------------------------------

const findTheOldest = function (people) {
  let age = people.map((person) => {
    return getAge(person);
  });

  let index = oldestInArrayIndex(age);
  return people[index];
};

function oldestInArrayIndex(arr) {
  let max = arr[0];
  let index = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
      index = i;
    }
  }
  return index;
}

function getAge(person) {
  if (!person.yearOfDeath) {
    const currentYear = new Date().getFullYear();
    return currentYear - person.yearOfBirth;
  } else {
    return person.yearOfDeath - person.yearOfBirth;
  }
}

//---------------------trial 2 --------------------------
// const findTheOldest = (people) => {
//   return people.reduce((oldest, currentPerson) => {
//     let oldestAge = getAge(oldest.yearOfDeath, oldest.yearOfBirth);
//     let currentPersonAge = getAge(
//       currentPerson.yearOfDeath,
//       currentPerson.yearOfBirth,
//     );

//     return currentPersonAge > oldestAge ? currentPerson : oldest;
//   });
// };

// function getAge(death, birth) {
//   if (!death) {
//     death = new Date().getFullYear();
//   }
//   return death - birth;
// }

// Do not edit below this line
module.exports = findTheOldest;
