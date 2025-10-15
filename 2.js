let numbers = [1, 2, 2, 3, 4, 4, 5];
function removeDuplicates() {
  for (let i = 0; i < numbers.length; i++) {
    let f = i + 1;
    if (numbers[i] === numbers[f]) {
      console.log("");
    } else {
      console.log(numbers[i]);
    }
  }
}
removeDuplicates();
