function printInfo(name,age){
    console.log(`${name}'s age is ${age}`);
}

// printInfo("muskan",  21);

function sum(a,b){
    console.log(a+b);
}

// sum(1,2);
// sum(4,5);
// sum(7,8);

function calcAvg(a,b,c){
    let avg = (a+b+c)/3;
    console.log(avg);
}

// calcAvg(2,4,6);

function printTable(n){
    for(let i=n; i<=n*10; i+=n){
        console.log(i);
    }
}

printTable(5);