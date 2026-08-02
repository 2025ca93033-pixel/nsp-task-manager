// NSP Task Manager — Vanilla JavaScript
// DevOps Assignment — GitLab to GitHub Migration Demo

let tasks = [];

function addTask() {
  const input = document.getElementById('taskInput');
  const text = input.value.trim();

  if (!text) {
    alert('Please enter a task!');
    return;
  }

  const task = {
    id: Date.now(),
    text: text,
    done: false
  };

  tasks.push(task);
  input.value = '';
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  renderTasks();
}

function renderTasks() {
  const list = document.getElementById('taskList');
  const totalCount = document.getElementById('totalCount');
  const doneCount = document.getElementById('doneCount');

  list.innerHTML = tasks.map(task => `
    <li class="${task.done ? 'done' : ''}">
      <span onclick="toggleTask(${task.id})">${task.text}</span>
      <button class="delete-btn" onclick="deleteTask(${task.id})">✕</button>
    </li>
  `).join('');

  totalCount.textContent = `Total: ${tasks.length}`;
  doneCount.textContent  = `Done: ${tasks.filter(t => t.done).length}`;
}

// Allow Enter key to add task
document.getElementById('taskInput').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') addTask();
});
