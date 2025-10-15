let nums = [4, 5, 2, 8, 10, 3];
let find = "";
function findMax() {
  for (let i = 0; i < nums.length; i++) {
    f = i + 1;
    if (nums[f] > nums[i]) {
      numbers = nums[f];
    }
  }
}
findMax();
console.log(numbers);
