//Create a JavaScript function that accepts a string, reverses it,
// and checks if the reversed string is a palindrome, then test your function
//  with various strings and print the results.

function checkPalindrome(string) {
  //let string = "Playwright";
  //let char = string.split("");
  let reverse = "";

  for (let i = string.length - 1; i >= 0; i--) {
    reverse = reverse + string[i]; //Concatenate the characters
  }
  console.log("Reversed String is "+ reverse);

  if (string === reverse) {
    console.log("Palindrome: true");
  } else {
    console.log("Palindrome:false");
  }
}
checkPalindrome("Playwright");
checkPalindrome("level");
