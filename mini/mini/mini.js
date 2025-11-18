// Select elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const clearBtn = document.getElementById('clearBtn');
const searchInput = document.getElementById('searchInput');

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Render tasks with optional search filter
function renderTasks(filter = '') {
    taskList.innerHTML = '';
    tasks
        .filter(task => task.text.toLowerCase().includes(filter.toLowerCase()))
        .map((task, index) => {
            const li = document.createElement('li');
            li.className = task.completed ? 'completed' : '';

            li.innerHTML = `
                <span onclick="toggleComplete(${index})">${task.text}</span>
                <button class="delete" onclick="deleteTask(${index})">Delete</button>
            `;

            taskList.appendChild(li);
        });
}

// Add new task
addBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    if (text === '') {
        alert('Please enter a task!');
        return;
    }
    const newTask = { text: text, completed: false };
    tasks.push(newTask);
    taskInput.value = '';
    saveTasks();
    renderTasks(searchInput.value);
});

// Mark as complete/incomplete
function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks(searchInput.value);
}

// Delete task
function deleteTask(index) {
    tasks = tasks.filter((_, i) => i !== index);
    saveTasks();
    renderTasks(searchInput.value);
}

// Clear all tasks
clearBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all tasks?')) {
        tasks = [];
        saveTasks();
        renderTasks(searchInput.value);
    }
});

// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Search tasks
searchInput.addEventListener('keyup', () => {
    const filter = searchInput.value;
    renderTasks(filter);
});

// Initial render
renderTasks();
