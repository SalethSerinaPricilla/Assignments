// Declare a global variable and shadow it inside a function using both `var` and `let` to see how they behave differently when printed.
/* 
const browserName = "Chrome";

function printBrowserVersion() {
  console.log(browserName); // undefined: var is hoisted without its value
  if (browserName === "Chrome") {
    console.log("Chrome");
  }

  var browserName = "Firefox"; // var: Hoisting - local variable is initially undefined

  // let browserName = "Edge";
  // ReferenceError: Cannot access 'browserName' before initialization

  console.log(browserName); // Firefox
}
printBrowserVersion();
 */

// To run var(printBrowserVersionVar) and let(printBrowserVersionLet) independently called each function separately

const browserName = "Chrome";

function printBrowserVersionVar() {
  console.log(browserName); // undefined: var is hoisted without its value

  // if condition is skipped since the local var is still undefined
  if (browserName === "Chrome") {
    console.log("Chrome");
  }
  var browserName = "Firefox"; // var: Hoisting - local variable is initially undefined

  console.log(browserName); // Firefox
}

function printBrowserVersionLet() {
  console.log(browserName);
  if (browserName === "Chrome") {
    console.log("Chrome");
  }
  let browserVersion = "Edge";
  // ReferenceError: Cannot access 'browserName' before initialization
  console.log(browserName);
}

printBrowserVersionVar();
printBrowserVersionLet();
