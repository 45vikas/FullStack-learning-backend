// NODE MODULES :- NODES  modules are cointain every install dependency for your projects

// package.lock.json ---> it record the exact version of every install dependecy, including its sub-depenency and their version 
// (like figlet uses express and express use another file than it is a sub dependecy)

// PACKAGE JSON
// package.json -->it store the dependecy and verison of the node_modules



// HOW TO CREATE package.json
// 1--> npm init
// 2--> and related requre data

// creating manually node (package.json)
// 🔹 1. Automatic way (recommended)

// Run this in your project folder:
// npm init
// 👉 This will ask you step-by-step questions:
// project name
// version
// description
// // entry point (usually index.js)
// git repo
// keywords
// author
// // license


// installing sub dependecies have there own pakage.json and have separate file
// sending code without nodu_modules only package.json(inisdie this dependecies and sub dependecies releted data store hota hai)


// LOCAL AND GLOBAL INITILIZATION OF PACKAGE
// 1---> local package is best practice for using npm package
// 2--> global package are not uses as in prokects

// intstall global package using [ npm install -g<-package name->] ---> after installation link the package with file who access globally [npm link <filename>]



// REQUIRE(asynchronous) VS IMPORT(synchronous)
// require:- it reuire all the module of a file
// import :- it give access which modules to be importes from the file.js   
//[import {sum,pi} from "./math"]
// and define [type:module ] =  in global filr of package.json


// diffrence in require and import
// require--> it load in order of written code (synchronous)
// import --> it load according to need (asynchrounous)



// LIBRARY VS FRAMEWORK
// LIBRARY :--   library is collection of pre-written code that can be used to perform specific task eg - axios
// FRAMEWORK  :- A Framework is a set of prewritten code that provide a structure for developing software application . eg :- express


// EXPRESS
// A node.js web application framework that heps us to make web application
// it is used to server side programming .
// client--req--server--res

// major uses of express
// 1- listen for incominng request (post , get , push);
// 2- parse (according to js code)
// 3- match response with routes(google.com/serach/main/home[after .com alll these are routes]) path matching for routes
// 4- responce

// express--->install from npm package














