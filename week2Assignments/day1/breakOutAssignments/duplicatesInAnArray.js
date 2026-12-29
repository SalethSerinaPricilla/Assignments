// Write the JS program to print duplicates in an array.
// let num=[56,78,90,23,90,76,43,56]

/*
pseudo code
for(let i=0){
   for(let j=i+1){
      num[i]===num[j]
      console.log(num[i])
   }
} */

//         0   1   2   3   4   5   6   7
let num = [56, 78, 90, 23, 90, 76, 43, 56];

for (let i = 0; i < num.length; i++) {
  //num.length gives the total number of element

  for (let j = i + 1; j < num.length; j++) {
    //j = i + 1; // 0 + 1 = 1, 

    if (num[i] === num[j]) {
      console.log(num[i]);
    }
/*
i = 0 → j starts at 1 and compares indexes 1 to 7  
i = 1 → j starts at 2 and compares indexes 2 to 7
i = 2 → j starts at 3 and compares indexes 3 to 7 
num[0] === num[7]  // 56 === 56
num[2] === num[4]  // 90 === 90
 */
  }
}
