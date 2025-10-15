// let add = [1, 2, 3, 4, 5];
// function sumOfArray() {
//   for (let i = 0; i < add.length; i++) {
//     return add[i];
//   }
//   for(let f=; f<add.length; f++){
//     return add[f]
//   }
// }
// console.log(sumOfArray());
function sumOfArrays(arr) {
  let sum = 0;
  for (let num of arr) {
    sum += num;
  }
  return sum;
}

console.log(sumOfArrays([1, 2, 3, 4, 5]));
