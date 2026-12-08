
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const emptyMessage = document.getElementById("emptyMessage");

let tasks = [];

function updateSummary() {

    totalTasks.innerText = `Total: ${tasks.length}`;

    const completed = tasks.filter(task => task.completed).length;

    completedTasks.innerText = `Completed: ${completed}`;

    emptyMessage.style.display =
        tasks.length === 0 ? "block" : "none";
}

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach(task => {

        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            renderTasks();
        });

        const span = document.createElement("span");
        span.className = "task-text";
        span.innerText = task.name;

        if (task.completed) {
            span.classList.add("completed");
        }

        const deleteButton = document.createElement("button");
        deleteButton.innerText = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {

            tasks = tasks.filter(t => t.id !== task.id);

            renderTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });

    updateSummary();
}

function addTask() {

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now(),
        name: taskName,
        completed: false
    };

    tasks.push(newTask);

    taskInput.value = "";

    renderTasks();
}

addButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {
        addTask();
    }

});

renderTasks();

