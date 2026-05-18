const counterDisplay = document.getElementById("count");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

let count = 0;

increaseBtn.addEventListener("click", function () {
  //only increase if count is less than 20
  if (count < 20) {
    count++;
    console.log(count);
    counterDisplay.textContent = count;
  }
});

decreaseBtn.addEventListener("click", function () {
  if (count > 0) {
    count--;
    console.log(count);

    counterDisplay.textContent = count;
  }
});

resetBtn.addEventListener("click", function () {
  counter = 0;
  counterDisplay.textContent = counter;
});

// for the createelement

const listButton = document.getElementById("listBtn");
const removeButton = document.getElementById("removeItem");
const list = document.getElementById("list");

listButton.addEventListener("click", function () {
  const li = document.createElement("li");

  li.textContent = "New Item Added";
  list.appendChild(li);
});

removeButton.addEventListener("click", function () {
  const lastItem = list.lastElementChild;

  if (lastItem) {
    lastItem.remove();
  }
});

// for my password
const seePassword = document.getElementById("toseepassword");
const showBtn = document.getElementById("showBtn");

showBtn.addEventListener("click", function () {
  if (seePassword.type === "password") {
    seePassword.type = "text";
    showBtn.textContent = "Hide";
  } else {
    seePassword.type = "password";
    showBtn.textContent = "show";
  }
});

// TOTAL NUMBER TYPED
const text = document.getElementById("text");
const totalCount = document.getElementById("totalcount");

text.addEventListener("input", function () {
  totalCount.textContent = text.value.length;
});
