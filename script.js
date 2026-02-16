

let tasks = [];

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const totalCount = document.getElementById("totalCount");
const clearAllBtn = document.getElementById("clearAllBtn");
const emptyState = document.getElementById("emptyState");

addBtn.addEventListener("click", addTask);
clearAllBtn.addEventListener("click", clearAllTasks);

taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

function addTask() {
  const text = taskInput.value.trim();

  if (text === "") {
    alert("Please enter a task!");
    return;
  }

  const task = {
    id: Date.now(),
    text: text,
    createdAt: new Date()
  };

  tasks.push(task);
  taskInput.value = "";
  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    emptyState.style.display = "block";
  } else {
    emptyState.style.display = "none";
  }

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-start";

    // Left side 
    const leftDiv = document.createElement("div");

    const title = document.createElement("div");
    title.textContent = task.text;

    const time = document.createElement("div");
    time.className = "task-time";
    time.innerHTML = `<i class="bi bi-calendar3"></i> ${getTimeAgo(task.createdAt)}`;

    leftDiv.appendChild(title);
    leftDiv.appendChild(time);

    // Delete Icon
    const deleteIcon = document.createElement("i");
    deleteIcon.className = "bi bi-trash text-danger delete-icon";
    deleteIcon.addEventListener("click", () => deleteTask(task.id));

    li.appendChild(leftDiv);
    li.appendChild(deleteIcon);

    taskList.appendChild(li);
  });

  updateCount();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  renderTasks();
}

function clearAllTasks() {
  tasks = [];
  renderTasks();
}

function updateCount() {
  totalCount.textContent = tasks.length;
}

// Time Function
function getTimeAgo(date) {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);

  if (seconds < 60) return "Just now";

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60)
    return minutes + (minutes === 1 ? " minute ago" : " minutes ago");

  const hours = Math.floor(minutes / 60);
  if (hours < 24)
    return hours + (hours === 1 ? " hour ago" : " hours ago");

  const days = Math.floor(hours / 24);
  return days + (days === 1 ? " day ago" : " days ago");
}
