// let names = ["tony", "bruce", "peter", "steve", "abc", "xyz", "pyq"];


// // let [winner, runnerup, others] = names;   // 'peter'
// let [winner, runnerup, ...others] = names;   // ['peter', 'steve', 'abc', 'xyz', 'pyq']



// Destructuring (objects)....
const student = {
    name: "Muskan",
    age: 21,
    class: "Third year",
    subjects: ["DBMS", "DAA", "AI", "SOFT COMPUTING"],
    username: "mussujaiss02",
    password:"123456"
};

let {username, password} = student;