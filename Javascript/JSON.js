let jsonRes = '{"fact":"A queen (female cat) can begin mating when she is between 5 and 9 months old.","length":77}'

let validRes = JSON.parse(jsonRes);
console.log(validRes.fact);

let student = {
    name : "Muskan",
    marks : 97,
};