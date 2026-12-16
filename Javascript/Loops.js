// console.log("1");
// console.log("2");
// console.log("3");
// console.log("4");
// console.log("5");

// for(let i=1; i<=10; i++){
//     console.log(i);
// }

// for(let i=5; i>=1; i--){
//     console.log(i);
// }

// print odd no.
// for(let i=1; i<=15; i+=2){
//     console.log(i);
// }

// print even no.
// for(let i=2; i<=10; i=i+2){
//     console.log(i);
// }

// Infinite loop
// for(let i=0; ; i++){
//     console.log(i);
// }

//multiplication table of 5

// let n = prompt("write your number");
// n = parseInt(n);
// for(let i=n; i<=n*10; i=i+n){
//     console.log(i);
// }

// nested for loop
// for(let i=1; i<=3; i++){
//     for(let j=1; j<=3; j++){
//         console.log(j);
//     }
// }

// while loop
// let i=1;
// while(i<=5){
//     console.log(i);
//     i++;
// }

// break keyword
// let i =1;
// while(i<=5){
//     if(i==4){
//         break;
//     }
//     console.log(i);
//     i++;
// }

// loops with arrays
// let fruits = ["mango","apple","banana","litchi","orange"];
// fruits.push("pineapple");
// for(let i=0; i<fruits.length; i++){
//     console.log(i, fruits[i]);
// }

// nested loops with nested arrays
// let heroes = [
//     ["ironman","spiderman","thor"],
//     ["superman","wonder woman","flash"]
// ]
// for(let i=0; i<heroes.length; i++){
//     console.log(i, heroes[i]);
//     for(let j=0; j<heroes[i].length; j++){
//         console.log(`j=${j}, ${heroes[i][j]}`);
//     }
// }

// for of loop
// let fruits = ["mango", "apple","banana","orange","litchi"];

// for(fruit of fruits){
//     console.log(fruit);
// }

// for(char of "apnacollege"){
//     console.log(char);
// }

// nested for of loop
let heroes = [["ironman","spiderman", "thor"],["superman","wonder woman","flash"]];
for(list of heroes){
    for(hero of list){
        console.log(hero);
    }
}