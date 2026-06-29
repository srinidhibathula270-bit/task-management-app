// Load tasks when the page opens
window.onload = function () {
    loadTasks();
};

function addTask() {
    let taskInput = document.getElementById("taskInput");
    let task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    createTask(task, false);
    saveTasks();

    taskInput.value = "";
}

function createTask(task, completed) {
    let li = document.createElement("li");

    li.innerHTML = `
        <span onclick="toggleComplete(this)" class="${completed ? "completed" : ""}">
            ${task}
        </span>
        <button class="edit-btn" onclick="editTask(this)">Edit</button>
        <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
    `;

    document.getElementById("taskList").appendChild(li);
}

function deleteTask(button) {
    button.parentElement.remove();
    saveTasks();
}

function editTask(button) {
    let span = button.parentElement.querySelector("span");

    let updatedTask = prompt("Edit your task:", span.innerText);

    if (updatedTask !== null && updatedTask.trim() !== "") {
        span.innerText = updatedTask;
        saveTasks();
    }
}

function toggleComplete(span) {
    span.classList.toggle("completed");
    saveTasks();
}

function saveTasks() {
    let tasks = [];

    document.querySelectorAll("#taskList li").forEach(li => {
        let span = li.querySelector("span");

        tasks.push({
            text: span.innerText.trim(),
            completed: span.classList.contains("completed")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    document.getElementById("taskList").innerHTML = "";

    tasks.forEach(task => {
        createTask(task.text, task.completed);
    });
}