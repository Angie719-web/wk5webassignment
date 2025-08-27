// 🚀 JavaScript Fundamentals Assignment
// Each section is commented for clarity

// 🎯 Part 1: Basics
document.getElementById("checkAgeBtn").addEventListener("click", function () {
  let age = prompt("Enter your age:");
  age = Number(age);

  if (age >= 18) {
    document.getElementById("ageResult").textContent = "✅ You are an adult.";
  } else {
    document.getElementById("ageResult").textContent = "❌ You are underage.";
  }
});

// ❤️ Part 2: Functions
function calculateTotal(price, quantity) {
  return price * quantity;
}

function formatMessage(message) {
  return `*** ${message.toUpperCase()} ***`;
}

document.getElementById("calcTotalBtn").addEventListener("click", function () {
  let total = calculateTotal(50, 3); // Example: price 50, quantity 3
  document.getElementById("totalResult").textContent = formatMessage(
    `Total is $${total}`
  );
});

// 🔁 Part 3: Loops
document.getElementById("showNumbersBtn").addEventListener("click", function () {
  let list = document.getElementById("numberList");
  list.innerHTML = ""; // clear previous

  for (let i = 1; i <= 5; i++) {
    let li = document.createElement("li");
    li.textContent = "Number " + i;
    list.appendChild(li);
  }
});

// 🌐 Part 4: DOM
document.getElementById("toggleTextBtn").addEventListener("click", function () {
  let text = document.getElementById("toggleText");
  text.classList.toggle("hidden");
});

// Example of another DOM interaction: change text color on click
document.getElementById("toggleText").addEventListener("click", function () {
  this.style.color = this.style.color === "blue" ? "black" : "blue";
});

// Third DOM interaction: create a new element
let newEl = document.createElement("p");
newEl.textContent = "👋 This was added dynamically with JavaScript!";
document.getElementById("dom").appendChild(newEl);
