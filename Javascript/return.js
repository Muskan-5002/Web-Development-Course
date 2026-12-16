// function sum(a,b){
//     console.log("hello");
//     console.log("hello");
//     return a+b;
//     console.log("hello2");
//     console.log("hello2");
// }

// console.log(sum(4,9))


// function isAdult(age){
//     if(age>=18){
//         return "adult";
//     } else {
//         return "not adult";
//     }
//     console.log("bye bye");
// }


// function getSum(n){
//     let sum = 0;

//     for(let i=1; i<=n; i++){
//         sum = sum + i;
//     }

//     return sum;
// }

let str = ["hi", "hello", "bye", "!"];

function concat(str){
    let result="";

    for(let i=0; i<str.length; i++){
        result += str[i];
    }

    return result;
}