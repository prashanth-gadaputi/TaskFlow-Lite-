export function renderTaskList(
taskListElement,
tasks
) {
taskListElement.innerHTML = '';
if (tasks.length === 0) {
taskListElement.innerHTML = `
 <div class="empty-state">
 <h2>No Tasks Yet</h2>
 <p>Add your first task </p>
 </div>
 `;
return;
}
tasks.forEach(task => {
const li = document.createElement('li');
li.className = `task ${
task.completed ? 'completed' : ''
}`;
li.dataset.id = task.id;
li.innerHTML = `
 <div class="task-left">
 <input
 type="checkbox"
${task.completed ? 'checked' : ''}
 >
 <span class="task-text">
${task.text}
 </span>
 </div>
 <div class="task-actions">
 <button class="delete-btn">
 Delete
 </button>
 </div>
 `;
taskListElement.appendChild(li);
});
}