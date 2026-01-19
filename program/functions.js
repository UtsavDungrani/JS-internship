// // // function greeting()
// // // {
// // //     alert("hello world");
// // // }
// // // greeting();

// // let announcement=function()
// // {
// //     alert("hello world");
// // }
// // announcement();

// let cubeThis=function(someNumber)
// {
//     document.getElementById("output").innerHTML=someNumber*someNumber*someNumber;
// }

// let x=prompt("what number you like to cube");
// cubeThis(x);

// let rectangleare=function(length, width)
// {
//     let area=length*width;
//     return area;
//     //document.getElementById("output").innerHTML=area;
// }

let rectangleare=(length,width)=>length*width;

let greeting=()=>"hello world";

console.log(greeting());

let length=prompt("enter length");
let width=prompt("enter width");

document.getElementById("output").innerHTML=rectangleare(length,width)