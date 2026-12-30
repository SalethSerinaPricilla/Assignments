// To print numbers that are divisible by '5' from 1 to 50"

function printMultiplesOfFive() {
  for (let i = 1; i <= 50; i++) {
    if (i % 5 === 0) {
      console.log(i);
    }
  }
}
printMultiplesOfFive();
