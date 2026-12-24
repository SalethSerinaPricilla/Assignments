// launchBrowser
function launchBrowser(browserName) {
  if (browserName === "Chrome") {
    // if the chrome is given without quotation then getting "ReferenceError: Chrome is not defined"
    console.log("Chrome");
  } else {
    console.log("Not a Chrome");
  }
}

launchBrowser("Chrome");
launchBrowser("edge");

//runTests
function runTests(testType) {
  switch (testType) {
    case "smoke":
      // if the smoke is given without quotation then getting "ReferenceError: smoke is not defined"
      console.log("smoke");
      break;

    case "sanity":
      console.log("sanity");
      break;

    case "regression":
      console.log("regression");
      break;

    default:
      console.log("smoke");
      break;
  }
}

runTests("smoke");
runTests("regression");
