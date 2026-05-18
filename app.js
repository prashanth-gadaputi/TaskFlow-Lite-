import {
saveTasks,
loadTasks
} from './modules/storage.js';
import {
renderTaskList
} from './modules/render.js';
import {
validateTaskInput
} from './modules/validation.js';
let tasks = loadTasks();
let currentFilter = 'all';
const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const errorMessage = document.getElementById('error-message');
const totalTasks = document.getElementById('total-tasks');
const completedTasks = document.getElementById('completed-tasks');
const pendingTasks = document.getElementById('pending-tasks');
const filterButtons = document.querySelectorAll('.filter-btn');
const themeToggle = document.getElementById('theme-toggle');
function createTask(text) {
return {
id: Date.now(),
text: text.trim(),
completed: false,
createdAt: new Date().toISOString()
};
}
function updateStats() {
totalTasks.textContent = tasks.length;
const completed = tasks.filter(
task => task.completed
).length;
completedTasks.textContent = completed;
pendingTasks.textContent = tasks.length - completed;
}
function getFilteredTasks() {
if (currentFilter === 'active') {
return tasks.filter(task => !task.completed);
}
if (currentFilter === 'completed') {
return tasks.filter(task => task.completed);
}
return tasks;
}
function refreshUI() {
renderTaskList(
taskList,
getFilteredTasks()
);
updateStats();
saveTasks(tasks);
}
refreshUI();
form.addEventListener('submit', e => {
e.preventDefault();
const error = validateTaskInput(input.value);
if (error) {
errorMessage.textContent = error;
return;
}
errorMessage.textContent = '';
const newTask = createTask(input.value);
tasks.unshift(newTask);
refreshUI();
input.value = '';
});
// TASK EVENTS
taskList.addEventListener('click', e => {
const taskElement = e.target.closest('.task');
if (!taskElement) return;
const taskId = Number(taskElement.dataset.id);
const taskIndex = tasks.findIndex(
task => task.id === taskId
);
// DELETE TASK
if (
e.target.classList.contains('delete-btn')
) {
const confirmDelete = confirm(
'Delete this task?'
);
if (!confirmDelete) return;
tasks.splice(taskIndex, 1);
refreshUI();
}
// TOGGLE COMPLETE
if (e.target.type === 'checkbox') {
tasks[taskIndex].completed =
e.target.checked;
refreshUI();
}
});
// FILTERS
filterButtons.forEach(button => {
button.addEventListener('click', () => {
filterButtons.forEach(btn => {
btn.classList.remove('active');
});
button.classList.add('active');
currentFilter =
button.dataset.filter;
refreshUI();

});
});
// DARK / LIGHT MODE
themeToggle.addEventListener('click', () => {
document.body.classList.toggle('light');
if (
document.body.classList.contains('light')
) {
themeToggle.textContent = ' ';
} else {
themeToggle.textContent = ' ';
}
});