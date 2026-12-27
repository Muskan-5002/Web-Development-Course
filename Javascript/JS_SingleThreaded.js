// This is synchronous nature...!!!
// let a = 25;
// console.log(a);
// let b = 10;
// console.log(b);
// console.log(a+b);


// JS single threaded hota hai (wo ek time pe sirf ek kaam ya execute krta hai) , setTimeout jo hota hai wo waiting ka kaam krta hai aur ye browser se hota hai kyunki browser MultiThreaded hota hai... 
// This is asynchronous nature...!!!
setTimeout(() => {
    console.log("apna college");
}, 2000)
setTimeout(() => {
    console.log("hello world");
}, 2000);
console.log("hello...");
