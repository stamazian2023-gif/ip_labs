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
// Завдання 1: Hoisting
console.log(a); // undefined (var піднімається та ініціалізується як undefined)
var a = 10;

// console.log(b); // ReferenceError: Cannot access 'b' before initialization (TDZ)
let b = 20;

// console.log(c); // ReferenceError: Cannot access 'c' before initialization (TDZ)
const c = 30;

// Завдання 2: Область видимості (Scope)
function testScope() {
    if (true) {
        var x = 5;   // функціональна область видимості
        let y = 10;  // блокова область видимості
        const z = 15; // блокова область видимості
    }
    console.log(x); // 5 (доступна за межами if)
    // console.log(y); // ReferenceError: y is not defined
    // console.log(z); // ReferenceError: z is not defined
}
testScope();

// Завдання 3: Приведення типів
console.log(5 + "5");      // "55" (конкатенація: число приводиться до рядка)
console.log("5" - 2);      // 3 (рядок приводиться до числа)
console.log(true + false); // 1 (1 + 0)
console.log(null + 1);     // 1 (null приводиться до 0)
console.log(undefined + 1);// NaN (undefined приводиться до NaN)
console.log(0 == false);   // true (нестроге порівняння з приведенням типів)
console.log(0 === false);  // false (строге порівняння: різні типи number і boolean)

// Завдання 4: Робота з об'єктами та Object.freeze()
const person = {
    name: "John",
    age: 30
};

// Властивості об'єкта у const змінювати можна:
person.age = 31;
person.city = "New York";
console.log(person); // { name: "John", age: 31, city: "New York" }

// Переприсвоїти сам об'єкт не можна:
// person = { name: "Alice", age: 25 }; // TypeError: Assignment to constant variable

const frozenPerson = {
    name: "John",
    age: 30
};

Object.freeze(frozenPerson); // заморожуємо об'єкт

frozenPerson.age = 31;       // ігнорується (у strict mode буде TypeError)
frozenPerson.city = "New York"; // ігнорується
console.log(frozenPerson);   // { name: "John", age: 30 }

// Завдання 5: Визначення типу даних
function checkType(value) {
    return typeof value;
}

console.log(checkType(10));      // "number"
console.log(checkType("Hello")); // "string"
console.log(checkType(null));    // "object" (історична особливість JS)
frozenPerson.age = 31;
frozenPerson.city = "New York";
console.log(frozenPerson);

function checkType(value) {
    return typeof value;
}

console.log(checkType(10));
console.log(checkType("Hello"));
console.log(checkType(null));