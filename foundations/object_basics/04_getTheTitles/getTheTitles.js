// const getTheTitles = function (books) {
//   return books.reduce((titles, book) => {
//     titles.push(book.title);
//     return titles;
//   }, []);
// };

const getTheTitles = function (books) {
  return books.map((book) => book.title);
};


// Do not edit below this line
module.exports = getTheTitles;
