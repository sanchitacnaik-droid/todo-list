// ===============================
// 1. Select HTML Elements
// ===============================

const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const taskCount = document.getElementById("taskCount");
const clearCompleted = document.getElementById("clearCompleted");

const filterButtons = document.querySelectorAll(".filter-btn");


// ===============================
// 2. Application State
// ===============================

// Get tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Current filter
let currentFilter = "all";


// ===============================
// 3. Save Tasks
// ===============================

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}


// ===============================
// 4. Generate Unique ID
// ===============================

function generateId() {

    return Date.now();

}


// ===============================
// 5. Add Task
// ===============================

function addTask(text) {

    const task = {

        id: generateId(),

        text: text,

        completed: false

    };

    tasks.push(task);

    saveTasks();

    renderTasks();

}


// ===============================
// 6. Get Filtered Tasks
// ===============================

function getFilteredTasks() {

    if (currentFilter === "active") {

        return tasks.filter(task => !task.completed);

    }

    if (currentFilter === "completed") {

        return tasks.filter(task => task.completed);

    }

    return tasks;

}


// ===============================
// 7. Render Tasks
// ===============================

function renderTasks() {

    todoList.innerHTML = "";

    const filteredTasks = getFilteredTasks();

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className = "todo-item";

        if (task.completed) {

            li.classList.add("completed");

        }

        li.dataset.id = task.id;


        // Checkbox

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.className = "task-checkbox";

        checkbox.checked = task.completed;


        // Task text

        const span = document.createElement("span");

        span.className = "todo-text";

        span.textContent = task.text;


        // Edit button

        const editButton = document.createElement("button");

        editButton.className = "edit-btn";

        editButton.dataset.action = "edit";

        editButton.textContent = "✏️";


        // Delete button

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-btn";

        deleteButton.dataset.action = "delete";

        deleteButton.textContent = "🗑️";


        // Add elements to li

        li.appendChild(checkbox);

        li.appendChild(span);

        li.appendChild(editButton);

        li.appendChild(deleteButton);


        // Add li to list

        todoList.appendChild(li);

    });


    updateTaskCount();

}


// ===============================
// 8. Update Task Count
// ===============================

function updateTaskCount() {

    const activeTasks = tasks.filter(task => !task.completed);

    const count = activeTasks.length;

    taskCount.textContent =
        `${count} ${count === 1 ? "task" : "tasks"} remaining`;

}


// ===============================
// 9. Toggle Task
// ===============================

function toggleTask(id) {

    const task = tasks.find(task => task.id === id);

    if (task) {

        task.completed = !task.completed;

        saveTasks();

        renderTasks();

    }

}


// ===============================
// 10. Delete Task
// ===============================

function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();

    renderTasks();

}


// ===============================
// 11. Edit Task
// ===============================

function editTask(id) {

    const task = tasks.find(task => task.id === id);

    if (!task) return;

    const newText = prompt("Edit your task:", task.text);

    if (newText === null) {

        return;

    }

    const trimmedText = newText.trim();

    if (trimmedText === "") {

        alert("Task cannot be empty.");

        return;

    }

    task.text = trimmedText;

    saveTasks();

    renderTasks();

}


// ===============================
// 12. Add Task Event
// ===============================

todoForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const text = todoInput.value.trim();

    if (text === "") {

        alert("Please enter a task.");

        return;

    }

    addTask(text);

    todoInput.value = "";

    todoInput.focus();

});


// ===============================
// 13. Event Delegation
// ===============================

todoList.addEventListener("click", function(event) {

    const todoItem = event.target.closest(".todo-item");

    if (!todoItem) return;

    const id = Number(todoItem.dataset.id);

    const action = event.target.dataset.action;


    if (action === "delete") {

        deleteTask(id);

    }


    if (action === "edit") {

        editTask(id);

    }

});


// ===============================
// 14. Checkbox Event
// ===============================

todoList.addEventListener("change", function(event) {

    if (!event.target.classList.contains("task-checkbox")) {

        return;

    }

    const todoItem = event.target.closest(".todo-item");

    const id = Number(todoItem.dataset.id);

    toggleTask(id);

});


// ===============================
// 15. Filter Tasks
// ===============================

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;


        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });


        button.classList.add("active");

        renderTasks();

    });

});


// ===============================
// 16. Clear Completed
// ===============================

clearCompleted.addEventListener("click", function() {

    tasks = tasks.filter(task => !task.completed);

    saveTasks();

    renderTasks();

});


// ===============================
// 17. Initial Render
// ===============================

renderTasks();