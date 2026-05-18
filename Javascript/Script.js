const boy = "valerian";

let girl = "chiamaka";

// const boy = "valerian";

const example = "30";

const num = "20";

const compare = 30 < 200;

console.log(compare);

let stan;
console.log(typeof stan);

const person = {
  name: "valerian",
  gender: "male",
  age: 30,
};

console.log(typeof person);

const Array = [
  "valerian",
  2,
  {
    name: "valerian",
    age: 94,
    address: "924942990",
  },
];

function message() {
  console.log("this is a function");
}
// OPERATORS

const sum = 4 / 3;

console.log(sum);

let x = 30;

x *= 20;

console.log(x);

let a = 10;

console.log(a);
// console.log(++a);
console.log(--a);

const y = "10";

const g = 10;

// console.log(y < g);
// console.log(y > g);
// console.log(y >= g);
// console.log(y <= g);

// Equality.....checks for the equality of the vlaues
console.log(y == g);
// strictly equal to ....check for the equality of the data type
console.log(y === g);

// FOR LOOP .... USED WHEN YOU KNOW THE NUMBERS OF TIMES YOU WANT THE LOOPS TO REPEAT
// for (let i = 1; i <= 100; i++) {
//   console.log("Im sorry");
// }

for (let j = 1; j <= 10; j++) {
  console.log(j);
}

// WHILE LOOP..... IS USED WHEN YOU DON'T KNOW HOW MANY TIME IT WILL RUN

// while (condtion) {
//   // what you want your code to do
// }

let z = 1;

while (z <= 5) {
  console.log(z);
  z++;
}

// do while loop ... run at least once, even if the condition is false
// do {
//   // code runs first
// }while(condition)

for (let i = 1; i <= 6; i++) {
  if (i === 3) continue;
  console.log(i);
}

function something() {
  console.log("any tin of my choice");
}

something();

function greet(firstName, lastName) {
  console.log("Hello" + " " + firstName + " " + lastName);
}

greet("valerian", "Pedro");

function add(x, y = 7) {
  return console.log(x + y);
}

add("10", "9");

const person2 = {
  name: "Valerian",
  age: 3,
  address: {
    street: "Eke awka",
    city: "Akwa",
    State: "Anambra",
  },
};

person2.lastName = "Chinetam";
delete person2.age;
console.log(person2.address.city);

console.log(person2.address);
console.log(person2["age"]);

