// Declare a global variable and shadow it inside a function using both `var` and `let` to see how they behave differently when printed.

const browserVersion = "Chrome";

function getBrowserVersion() {
  console.log(browserVersion); // undefined: var is hoisted without its value
  if (browserVersion === "Chrome") {
    console.log("Chrome");
  }

  var browserVersion = "Chrome"; //var: Hoisting - local variable is initially undefined

  //let browserVersion = "Chrome";
  // ReferenceError: Cannot access 'browserVersion' before initialization

  console.log(browserVersion); //Chrome
}
getBrowserVersion();
