const todoForm = document.querySelector('#todo-form');
const taskInput = document.querySelector('#task-input');
const taskList = document.querySelector('#task-list');
const emptyMessage = document.querySelector('#empty-message');
const clearAllButton = document.querySelector('#clear-all-button');
const themeToggle = document.querySelector('#theme-toggle');

function updateThemeButton() {
  const isDarkMode = document.body.classList.contains('dark-mode');
  themeToggle.setAttribute('aria-pressed', String(isDarkMode));
  themeToggle.innerHTML = isDarkMode
    ? '<span aria-hidden="true">☀️</span> Light mode'
    : '<span aria-hidden="true">🌙</span> Dark mode';
}

function updateEmptyMessage() {
  const hasTasks = taskList.children.length > 0;
  emptyMessage.hidden = hasTasks;
  clearAllButton.hidden = !hasTasks;
}

function createTask(taskText) {
  const taskItem = document.createElement('li');
  taskItem.className = 'task-item';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = 'task-checkbox';
  checkbox.setAttribute('aria-label', `Mark "${taskText}" as complete`);

  const text = document.createElement('span');
  text.className = 'task-text';
  text.textContent = taskText;

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.className = 'delete-button';
  deleteButton.textContent = 'Delete';
  deleteButton.setAttribute('aria-label', `Delete "${taskText}"`);

  checkbox.addEventListener('change', () => {
    taskItem.classList.toggle('completed', checkbox.checked);
  });

  deleteButton.addEventListener('click', () => {
    taskItem.remove();
    updateEmptyMessage();
  });

  taskItem.append(checkbox, text, deleteButton);
  taskList.appendChild(taskItem);
}

todoForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const taskText = taskInput.value.trim();
  if (!taskText) {
    return;
  }

  createTask(taskText);
  taskInput.value = '';
  taskInput.focus();
  updateEmptyMessage();
});

clearAllButton.addEventListener('click', () => {
  const shouldClear = window.confirm('Are you sure you want to delete all tasks?');

  if (!shouldClear) {
    return;
  }

  taskList.replaceChildren();
  updateEmptyMessage();
  taskInput.focus();
});

themeToggle.addEventListener('click', () => {
  const isDarkMode = document.body.classList.toggle('dark-mode');
  localStorage.setItem('todo-theme', isDarkMode ? 'dark' : 'light');
  updateThemeButton();
});

if (localStorage.getItem('todo-theme') === 'dark') {
  document.body.classList.add('dark-mode');
}

updateEmptyMessage();
updateThemeButton();
