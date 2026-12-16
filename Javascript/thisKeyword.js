const student = {
    name : "Muskan",
    age: 21,
    eng : 90,
    phy : 95,
    math : 85,
    getAvg() {
        console.log(this);
        let avg = (this.eng + this.phy + this.math) / 3;
        console.log(avg);
    }
}

function getAvg() {
    console.log(this);
}