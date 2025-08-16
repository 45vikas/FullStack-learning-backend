// math file it export  in another file using export (module.export)
// module.export file using export
// and use anywhere using require
// module.exports.sum = (a,b)=> a+b;
// module.exports.mul  = (a,b)=> a*b;
// module.exports.g= 9.8;
// module.exports.pi = 3.14;
// instead not using module is also a valid code when its have a obj and function

//module.exports = 123;  // module.export is special object
// collectevly export multiple value than create an object and passes using module,export



// let obj ={
//     sum : sum,
//     mul : mul,
//     g : g,
//     pi : pi,
// }
// export obj using module
// module.exports = obj;


// IMPORT METHOD / export the file to acess in another file 
export const sum = (a,b)=> a+b;
export const mul  = (a,b)=> a*b;
export const g= 9.8;
export const pi = 3.14;
