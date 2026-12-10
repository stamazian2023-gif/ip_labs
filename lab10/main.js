console.log("Програма запущена!");

let n1 = Number(prompt("Введіть розмір ромба n:"));
let diamond = "";

if (!Number.isInteger(n1) || n1 < 1) {
  n1 = 3;
}

for (let row = 1; row <= n1; row++) {
  let line = "";
  for (let asc = 1; asc <= row; asc++) {
    line += asc;
  }
  for (let desc = row - 1; desc >= 1; desc--) {
    line += desc;
  }
  diamond += line + "\n";
}

for (let row = n1 - 1; row >= 1; row--) {
  let line = "";
  for (let asc = 1; asc <= row; asc++) {
    line += asc;
  }
  for (let desc = row - 1; desc >= 1; desc--) {
    line += desc;
  }
  diamond += line + (row > 1 ? "\n" : "");
}

console.log(diamond);
alert(diamond);
document.getElementById("task1-output").textContent = diamond;

let n2 = Number(prompt("Введіть n для ряду S = 1 + 1/2 + ... + 1/n:"));

if (!Number.isInteger(n2) || n2 < 1) {
  n2 = 5;
}

let sum = 0;
let terms = [];

for (let i = 1; i <= n2; i++) {
  sum += 1 / i;
  terms.push(i === 1 ? "1" : `1/${i}`);
}

const seriesResult = `S = ${terms.join(" + ")} = ${sum.toFixed(6)}`;
console.log(seriesResult);
alert(seriesResult);
document.getElementById("task2-output").textContent = seriesResult;

const secretNumber = Math.floor(Math.random() * 20) + 1;
let attempts = 0;
let guessed = false;

do {
  const input = prompt("Вгадайте число від 1 до 20:");
  if (input === null) {
    alert("Гру завершено. Число: " + secretNumber);
    break;
  }

  const guess = Number(input);
  attempts++;

  if (Number.isNaN(guess) || guess < 1 || guess > 20) {
    alert("Введіть число від 1 до 20");
    continue;
  }

  if (guess < secretNumber) {
    alert("більше");
  } else if (guess > secretNumber) {
    alert("менше");
  } else {
    guessed = true;
    alert(`Вгадали за ${attempts} спроб(и)! Число: ${secretNumber}`);
  }
} while (!guessed);

const gameResult = `Загадане число: ${secretNumber}, спроб: ${attempts}`;
console.log(gameResult);
document.getElementById("task3-output").textContent = gameResult;