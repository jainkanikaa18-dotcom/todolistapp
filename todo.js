let inputBox = document.getElementById("inputtext");
let addBtn = document.getElementById("btn");
let taskList = document.getElementById("tasklist");
let clearBtn = document.getElementById("clear");

let totalTasks = document.getElementById("totalTasks");
let completedTasks = document.getElementById("completedTasks");
let pendingTasks = document.getElementById("pendingTasks");


let tasks = JSON.parse(localStorage.getItem("tasks"));

if (!Array.isArray(tasks)) {
    tasks = [];
}

tasks.forEach(function (task) {
    createTask(task);
});

addBtn.addEventListener("click", function () {
    console.log("Button clicked");
    let taskText = inputBox.value.trim();
    if (taskText === "") {
        alert("Please enter the task.");
        return;
    }

    createTask(taskText);
    updateStats();

    tasks.push(taskText);
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
    inputBox.value = "";
});


clearBtn.addEventListener("click", function () {
    taskList.innerHTML = "";
    tasks = [];
    localStorage.removeItem("tasks");
    updateStats();
});

function createTask(taskText) {
    let li = document.createElement("li");
    li.innerText = taskText;

    li.addEventListener("click", function () {
        li.classList.toggle("completed");
        updateStats();
    });
    let editBtn = document.createElement("edit-btn");
    editBtn.innerText = "Edit";
    li.appendChild(editBtn);
    editBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        let newTask = prompt("Edit your task: ", taskText);
        if (newTask !== null && newTask.trim() !== "") {
            li.firstChild.textContent = newTask;
        }
    })

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    li.appendChild(deleteBtn);

    deleteBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        li.remove();
        updateStats();

        tasks = tasks.filter(function (task) {
            return task !== taskText;
        });
        localStorage.setItem(
            "tasks",
            JSON.stringify(tasks)
        );
    });
    taskList.appendChild(li);

    let btnContainer = document.createElement("div");
    btnContainer.appendChild(editBtn);
    btnContainer.appendChild(deleteBtn);
    li.appendChild(btnContainer);
}

function updateStats() {
    let total = taskList.children.length;
    let completed = document.querySelectorAll("#tasklist .completed").length;
    let pending = total - completed;

    totalTasks.innerText = "TotalTasks : " + total;
    completedTasks.innerText = "CompletedTasks : " + completed;
    pendingTasks.innerText = "PendingTasks : " + pending;

}













