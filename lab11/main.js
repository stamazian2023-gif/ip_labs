console.log("Лабораторна робота № 11 запущена!");

function calculateSum(n) {
  if (!Number.isInteger(n) || n < 1) {
    return 0;
  }
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}


const multiply = function (a, b) {
  return a * b;
};


const power = (a, b) => a ** b;


function harmonicSeries(n) {
  if (!Number.isInteger(n) || n <= 1) {
    return n === 1 ? 1 : 0;
  }
  return 1 / n + harmonicSeries(n - 1);
}


function createMultiplier(multiplier) {
  return function (number) {
    return number * multiplier;
  };
}

function processSet(set, callback) {
  set.forEach((element) => {
    callback(element);
  });
}


const n1 = 5;
const res1 = `Завдання 1: calculateSum(${n1}) = ${calculateSum(n1)}`;
console.log(res1);
document.getElementById("task1-output").textContent = res1;

const res2 = `Завдання 2: multiply(6, 7) = ${multiply(6, 7)}`;
console.log(res2);
document.getElementById("task2-output").textContent = res2;

const res3 = `Завдання 3: power(2, 5) = ${power(2, 5)}`;
console.log(res3);
document.getElementById("task3-output").textContent = res3;

const n4 = 4;
const res4 = `Завдання 4: harmonicSeries(${n4}) = ${harmonicSeries(n4).toFixed(6)}`;
console.log(res4);
document.getElementById("task4-output").textContent = res4;

const double = createMultiplier(2);
const triple = createMultiplier(3);
const res5 = `Завдання 5: double(10) = ${double(10)}, triple(10) = ${triple(10)}`;
console.log(res5);
document.getElementById("task5-output").textContent = res5;

const uniqueNumbers = new Set([10, 20, 30, 20]);
const setResults = [];
processSet(uniqueNumbers, (val) => {
  setResults.push(val * 2);
});
const res6 = `Завдання 6*: Set [10, 20, 30, 20] -> подвоєні елементи: ${setResults.join(", ")}`;
console.log(res6);
document.getElementById("task6-output").textContent = res6;