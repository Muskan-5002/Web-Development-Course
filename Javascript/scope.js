// Function Scope

// let sum = 54; // Global Scope

// function calSum (a,b){
//     let sum = a+b; // Function Scope
//     console.log(sum);
// }

// calSum(1,2);
// console.log(sum);



// Block Scope 

// {
//     let a = 25;
// }
// console.log(a);

// for(let i=1; i<=5; i++){
//     console.log(i);
// }
// console.log(i);

// let age= 25;
// if(age >=18) {
//     let str = "adult";
//     console.log(str);
// }


// Lexical Scope
// function outerFunc() {
//     let x = 5;
//     let y = 6;
//     function innerFunc() {
//         console.log(x);
//     }

//     innerFunc();  // 5
// }

function outerFunc() {
    let x = 5;
    let y = 6;
    function innerFunc() {
        let a = 10;
        console.log(x);
    }

    console.log(a);
    innerFunc();  // error 
}