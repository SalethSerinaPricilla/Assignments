// Use callbacks to handle asynchronous tasks in JavaScript

const browser = "Chrome"; // Global variable

function printBrowserVersion(version) {
  // version is parameter that receives the browser value
  console.log(`Browser version using callback: ${version}`);
}
function checkBrowserVersion(callback) {
  // callback Parameter that accepts another function
  setTimeout(function () {
    // to simulate a delay
    callback(browser); // invoke the callback function and pass the browser value to it
  }, 2000); // Wait for 2secs before executing the callback
}

checkBrowserVersion(printBrowserVersion); // Passing printBrowserVersion as a callback argument to checkBrowserVersion
