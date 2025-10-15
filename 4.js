let numbers=[1, 2, 3, 4, 5];
function sumOfArrays(arr) {
  let sum = 0;
  for (let num of arr) {
    sum += num;
  }
  return sum;
}

console.log(sumOfArrays([1, 2, 3, 4, 5]));
