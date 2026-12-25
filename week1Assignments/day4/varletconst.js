// var as block variable first then let

const browserVersion = "Chrome";

function getBrowserVersion() {
  if (browserVersion === "Chrome") {
    console.log("chrome");
  }

  var browserVersion = "Chrome";

  // let browserVersion ="Chrome";
  // ReferenceError: Cannot access 'browserVersion' before initialization

  console.log(browserVersion);
}
getBrowserVersion();
