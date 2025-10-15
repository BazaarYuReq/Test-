let word = "hello";
let vowels = ["a", "e", "i", "o", "u"];

function countVowels(word) {
  let count = 0;
  for (let letter of word) {
    if (vowels.includes(letter)) {
      count++;
    }
  }
  return count;
}

console.log(countVowels(word)); // Output: 2
