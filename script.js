const dueDate = new Date("2026-04-16T18:00:00");
const timeEl = document.getElementById("timeRemaining");
const checkbox = document.getElementById("checkbox");
const title = document.getElementById("title");
const status = document.getElementById("status");

/* Time Remaining Logic */
function updateTime() {
const now = new Date();
const diff = dueDate - now;

if (diff <= 0) {
const hours = Math.floor(Math.abs(diff) / (1000 * 60 * 60));
if (hours < 1) {
timeEl.textContent = "Due now!";
} else {
timeEl.textContent = `Overdue by ${hours} hour(s)`;
}
return;
}

const days = Math.floor(diff / (1000 * 60 * 60 * 24));

if (days === 0) {
timeEl.textContent = "Due today";
} else if (days === 1) {
timeEl.textContent = "Due tomorrow";
} else {
timeEl.textContent = `Due in ${days} days`;
}
}

/* Run once + update every 60 seconds */
updateTime();
setInterval(updateTime, 60000);

/* Checkbox Behavior */
checkbox.addEventListener("change", () => {
if (checkbox.checked) {
title.classList.add("completed");
status.textContent = "Done";
} else {
title.classList.remove("completed");
status.textContent = "Pending";
}
});

/* Buttons */
document.querySelector('[data-testid="test-todo-edit-button"]')
.addEventListener("click", () => {
console.log("Edit clicked");
});

document.querySelector('[data-testid="test-todo-delete-button"]')
.addEventListener("click", () => {
alert("Delete clicked");
});
