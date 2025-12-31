window.onload = function () {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    savedTasks.forEach(task => addTaskToDOM(task.text, task.completed));
};

const addBtn = document.getElementById("add-btn");
const input = document.getElementById("todo-input");

addBtn.addEventListener("click", addTask);
input.addEventListener("keypress", function(e) {
    if (e.key === 'Enter') addTask();
});

function addTask() {
    const taskText = input.value.trim();
    if (taskText === "") {
        alert("Please enter a task.");
        return;
    }

    addTaskToDOM(taskText, false);
    saveTasks();
    input.value = "";
}

function addTaskToDOM(text, isCompleted) {
    const ul = document.getElementById('todo-list');
    const li = document.createElement('li');

    li.className = isCompleted ? 'completed' : '';

    li.innerHTML = `
        <span>${text}</span>
        <div class="buttons">
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        </div>
    `;

    li.querySelector("span").addEventListener("click", () => {
        li.classList.toggle("completed");
        saveTasks();
    });

    li.querySelector(".delete-btn").addEventListener("click", () => {
        li.remove();
        saveTasks();
    });

    li.querySelector(".edit-btn").addEventListener("click", () => {
        const currentText = li.querySelector("span").innerText;
        const newText = prompt("Edit your task:", currentText);
        if (newText !== null && newText.trim() !== "") {
            li.querySelector("span").innerText = newText.trim();
            saveTasks();
        }
    });
    ul.appendChild(li);
}

function saveTasks() {
    const tasks = [];
    document.querySelectorAll('#todo-list li').forEach(li => {
        tasks.push({
            text: li.querySelector('span').innerText,
            completed: li.classList.contains('completed')
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}