// function savetoDb(data, success, failure){
//     let internetSpeed = Math.floor(Math.random() * 10) + 1;
//     if(internetSpeed > 4) {
//         success();
//     } else {
//         failure();
//     }
// }

// savetoDb(
//     "Muskan Jaiswal",
//     () => {
//         console.log("success : Your data was saved");
//         savetoDb(
//             "hello world",
//             () => {
//                 console.log("success2 : data2 saved");
//                 savetoDb(
//                     "muskan",
//                     () => {
//                         console.log("success3 : data3 saved");
//                     },
//                     () => {
//                         console.log("failure3 : weak connection")
//                     }
//                 )
//             },
//             () => {
//                 console.log("failure2 : weak connection");
//             }
//         );
//     },
//     () => {
//         console.log("failure : Weak connection. Data not saved");
//     }
// );

function savetoDb(data){    
    return new Promise((resolve, reject) => {
        let internetSpeed = Math.floor(Math.random() * 10) + 1;
        if(internetSpeed > 4) {
            resolve("success : data was saved");
        } else {
            reject("failure : weak connection");
        }
    });
}

savetoDb("apna college")
.then((result) => {
    console.log("data1 saved");
    console.log("result of promise: ", result);
    return savetoDb("hello world");
})
.then((result) => {
    console.log("data2 saved");
    console.log("result of promise: ", result);
    return savetoDb("muskan");
})
.then((result) => {
    console.log("data3 saved");
    console.log("result of promise: ", result);
})
.catch((error) => {
    console.log("Promise was rejected");
    console.log("error of promise: ", error);
});