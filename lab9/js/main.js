console.log(a);
var a = 10;

let b = 20;

const c = 30;

function testScope() {
    if (true) {
        var x = 5;
        let y = 10;
        const z = 15;
    }
    console.log(x);
}
testScope();

console.log(5 + "5");
console.log("5" - 2);
console.log(true + false);
console.log(null + 1);
console.log(undefined + 1);
console.log(0 == false);
console.log(0 === false);

const person = {
    name: "John",
    age: 30
};

person.age = 31;
person.city = "New York";
console.log(person);

const frozenPerson = {
    name: "John",
    age: 30
};

Object.freeze(frozenPerson);

frozenPerson.age = 31;
frozenPerson.city = "New York";
console.log(frozenPerson);

function checkType(value) {
    return typeof value;
}

console.log(checkType(10));
console.log(checkType("Hello"));
console.log(checkType(null));