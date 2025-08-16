// NODE JS
// It is a server side programming 
// It is not a library or module
// it is a javascript

// NODE REPL
// R- Read
// E- Evalute
// P- Print
// L- Loop
// node is run with terminal using node


// PROCESS IN NODE=  this object provide information about and control over the current Node.js process
// process.argv = it is a argument passes whrn code is run
// > process.argv
// [ 'C:\\Program Files\\nodejs\\node.exe' ]
// console.log(process.argv); // it return array of curent location and one node location
// if we passes the argument using cmd line when code executed
// C:\Users\vy993\OneDrive\Desktop\sigma 4.0 code\Backend node js>node aboutNode.js [ hello vikas] = these two value passes whrn code executed as a argument
// [
//   'C:\\Program Files\\nodejs\\node.exe',
//   'C:\\Users\\vy993\\OneDrive\\Desktop\\sigma 4.0 code\\Backend node js\\aboutNode.js',
//   'hello',
//   'vikas'
// ]


// create js file through location using :---- type nul> filename.js
// creating file and run through node cmd
// C:\Users\vy993\OneDrive\Desktop\sigma 4.0 code\Backend node js> node aboutNode.js
// let n= 5;
// for(let i=0; i<=n;i++){
//     console.log("hii node repl" ,i)
// }
// console.log("out from loop")


// let argv = process.argv; // argumnet passes at runtime of node
// for(let i=2; i<argv.length ; i++){
//     console.log("hii to every argument =" ,argv[i]);
// }

// module. for math value
// require use to acces the file which is outside file with path


// const math = require("./math");  //import file using require method
// console.log(math.sum(2,4));
// console.log(math.mul(2,4));


// console.log(math);
// require directory from another file  = require directory 
// in first step it find the index.js inside the directory


// const friutsInfo = require("./fruits");

// console.log(friutsInfo);

import {sum,pi} from "./math.js"
console.log(sum(1,2));
console.log(pi);
// import random word pakage from backend file
import { generate} from "random-words"; // it genrate every time a diffrent word
console.log(generate());

