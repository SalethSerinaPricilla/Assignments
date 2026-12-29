//reverse a string (Testleaf) - Frequently asked question

//            01234567
let string = "Testleaf";
let reverse = "";

for (let i = string.length - 1; i >= 0; i--) {
  // i = string.length - 1; i=8-1
  reverse = reverse + string[i];
}

console.log(reverse); // faeltseT
