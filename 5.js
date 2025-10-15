function fuzzBizz() {
  for (let i = 1; i <= 100; i++) {
    if (i % 15 === 0) {
      console.log("fuzzbizz");
    } else if (i % 3 === 0) {
      console.log("fuzz");
    } else if (i % 5 === 0) {
      console.log("bizz");
    } else {
      console.log(i);
    }
  }
}
fuzzBizz();
