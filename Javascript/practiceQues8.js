// check multiple of 10

// let nums = [10, 20, 30, 40];

// let ans = nums.every((el)=> el % 10 ==0);
// console.log(ans);


// min number find

let arr = [1,5,3,8,6,9,3,5,7,86,47,65,3,56,8];

let min = arr.reduce((min, el)=>{
    if(min < el){
        return min;
    }else {
        return el;
    }
});


console.log(min);