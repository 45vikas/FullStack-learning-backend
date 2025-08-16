const figlet = require("figlet");

figlet("Vikas yadav!!", function (err, data) {
  if (err) {
    console.log("Something went wrong...");
    console.dir(err);
    return;
  }
  console.log(data);
});
// figlet is a code that written by developer to print something on commond line

