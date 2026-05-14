const element = document.getElementById("yrddrdr");

console.log(element);



// // FOR GET ELEMENT BY TAGNAME
// const paragraphs = document.getElementsByTagName("p");

// console.log(paragraphs);

// // FOR CLASSNAME
// const gentle = document.getElementsByClassName("testing");

// console.log(gentle);

// const anything = document.createElement("div");

// div.textContent = "Welcome to Innotech Academy";

// const item = document.getElementById("menu");

// const list = document.createElement("li");

// list.textContent = "Services";

// // innerHtml

// item.appendChild(list);

const button = document.getElementById("btn");
const text = document.getElementById("text");

button.addEventListener("click", function () {
  text.textContent = "You clicked the button!";
});





// # ⚙️ script.js

```javascript
// ========================================
// 1. GREETING APP
// ========================================

const greetBtn = document.getElementById("greetBtn");
const nameInput = document.getElementById("nameInput");
const greeting = document.getElementById("greeting");

greetBtn.addEventListener("click", function () {
  greeting.textContent = "Hello " + nameInput.value;
});


// ========================================
// 2. ADDITION CALCULATOR
// ========================================

const addBtn = document.getElementById("addBtn");
const result = document.getElementById("result");

addBtn.addEventListener("click", function () {

  const num1 = Number(document.getElementById("num1").value);
  const num2 = Number(document.getElementById("num2").value);

  result.textContent = "Result: " + (num1 + num2);
});


// ========================================
// 3. EVEN OR ODD CHECKER
// ========================================

const checkBtn = document.getElementById("checkBtn");
const checkResult = document.getElementById("checkResult");

checkBtn.addEventListener("click", function () {

  const number = Number(document.getElementByICOd("checkNumber").value);

  if (number % 2 === 0) {
    checkResult.textContent = "Even Number";
  } else {
    checkResult.textContent = "Odd Number";
  }

});


// ========================================
// 4. CHARACTER COUNTER
// ========================================

const textArea = document.getElementById("textArea");
const charCount = document.getElementById("charCount");

textArea.addEventListener("input", function () {
  charCount.textContent = textArea.value.length;
});


// ========================================
// 5. COUNTER APP
// ========================================

const countDisplay = document.getElementById("count");
const increase = document.getElementById("increase");
const decrease = document.getElementById("decrease");
const reset = document.getElementById("reset");

let count = 0;

increase.addEventListener("click", function () {
  count++;
  countDisplay.textContent = count;
});


decrease.addEventListener("click", function () {
  count--;
  countDisplay.textContent = count;
});


reset.addEventListener("click", function () {
  count = 0;
  countDisplay.textContent = count;
});


// ========================================
// 6. TODO LIST
// ========================================

const taskInput = document.getElementById("taskInput");
const addTask = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

addTask.addEventListener("click", function () {

  const li = document.createElement("li");

  li.textContent = taskInput.value;

  taskList.appendChild(li);

  taskInput.value = "";


  // REMOVE TASK WHEN CLICKED
  li.addEventListener("click", function () {
    li.remove();
  });

});


// ========================================
// 7. RANDOM BACKGROUND COLOR
// ========================================

const colorBtn = document.getElementById("colorBtn");

colorBtn.addEventListener("click", function () {

  const randomColor =
    "#" + Math.floor(Math.random() * 16777215).toString(16);

  document.body.style.backgroundColor = randomColor;

});


// ========================================
// 8. PASSWORD TOGGLE
// ========================================

const password = document.getElementById("password");
const showBtn = document.getElementById("showBtn");

showBtn.addEventListener("click", function () {

  if (password.type === "password") {
    password.type = "text";
    showBtn.textContent = "Hide";
  } else {
    password.type = "password";
    showBtn.textContent = "Show";
  }

});
  

// ========================================
// 9. DIGITAL CLOCK
// ========================================

const clock = document.getElementById("clock");

setInterval(function () {

  const now = new Date();

  clock.textContent = now.toLocaleTimeString();

}, 1000);


// ========================================
// 10. DARK MODE
// ========================================

const darkBtn = document.getElementById("darkBtn");

darkBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});
```

---

# 🧠 CONCEPTS COVERED

This single project teaches:

* Variables
* Data Types
* Functions
* Events
* Conditions
* Loops
* Arrays (can be extended)
* DOM Manipulation
* Creating Elements
* Removing Elements
* Styling with JavaScript
* setInterval()
* Input Handling
* String Methods
* Math.random()
* Class Toggling

---

# 🚀 HOW TO TEACH THIS PROJECT

## DAY 1

* HTML Structure
* Selecting Elements
* Events

## DAY 2

* Calculator
* Even/Odd Checker
* Counter App

## DAY 3

* Todo List
* Create & Remove Elements

## DAY 4

* Random Colors
* Password Toggle
* Dark Mode

## DAY 5

* Digital Clock
* Revision
* Student Practice

---

# 🎯 CLASS CHALLENGES

Ask students to:

1. Prevent counter from going below 0
2. Add a clear-all button for todo list
3. Change counter color based on value
4. Add Enter key support to todo list
5. Add date display beside clock
6. Make dark mode save automatically

---

# 🔥 FINAL MESSAGE FOR STUDENTS

“Programming is learned by building.
The more you practice small projects,
the better you become.” 🚀
