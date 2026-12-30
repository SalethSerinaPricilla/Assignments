//Given a string s consisting of words and spaces,
//  return the length of the last word in the string.

let s = "saleth serina"
let word = s.split(" ");
let lastword =word[word.length-1]
//let lastword = word.length-1 // with this undefined since it gives number of (index), not a word
console.log(lastword.length);

/*
1. Trim the String
2. Split the String into Words
3. Identify the Last Word
4. Calculate the Length of the Last Word
5. Return the length */

let a = "serina pricilla";
let trimmedString = a.trim();
let word2 = trimmedString.split(" ");
let lastWord1 = word2[word2.length - 1];
let lastWordLength = lastWord1.length;
console.log(lastWordLength); 


