// for each...
// let arr = [1,2,3,4,5];

// arr.forEach((el)=> {
//     console.log(el);     // 1 2 3 4 5
// });

// arr.forEach(function (el) {
//     console.log(el);
// });

// let print = function(el) {
//     console.log(el);
// }

// arr.forEach(print);

// let arr = [{
//     name: "Muskan",
//     marks: 95
// },
// {
//     name: "Khushi",
//     marks: 94
// },
// {
//     name: "Anjali",
//     marks: 87
// }
// ];

// arr.forEach((student)=> {
//     console.log(student.marks);
// })

// Map...
let num=[1,2,3,4];

let double = num.map((el)=> {
    return el * 2;       // [2, 4, 6, 8]
})


// Filter...
let numbers = [1,2,3,4,7,8,2,9,10,12,11];
let even = numbers.filter((el) =>{
    return el % 2 == 0;     // even-> true, odd-> false
})

// every...
// [1,2,3,4].every((el)=> { (el % 2==0)});  // false

// some...
// [1,2,3,4].every((el)=> { (el % 2==0)});  // true

// reduce...
let nums = [1,2,3,4];
let finalValue = nums.reduce((res,el) => {
    return res + el;
});
// console.log(finalValue);

let arr = [1, 4, 2, 5, 6, 11, 7, 2, 9, 2];

// let max = -1;
// for(let i=0; i<arr.length; i++) {
//     if(max < arr[i]) {
//         max = arr[i];
//     }
// }

// console.log(max);

let max = arr.reduce((max, el)=> {
    if(max < el) {
        return el;
    } else {
        return max;
    }
});
console.log(max);