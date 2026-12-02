const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');
const emptyState = document.querySelector('#empty-state');
const taskCount = document.querySelector('#task-count');

function updateSummary() {
  const items = list.querySelectorAll('.todo-item');
  const total = items.length;
  const completed = list.querySelectorAll('.todo-item.is-complete').length;
  taskCount.textContent = `${total} ${total === 1 ? 'task' : 'tasks'}`;
  emptyState.hidden = total > 0;
  list.setAttribute('aria-label', `Todo items, ${completed} of ${total} completed`);
}

function addTodo(text) {
  const item = document.createElement('li');
  item.className = 'todo-item';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.setAttribute('aria-label', `Mark ${text} as complete`);

  const label = document.createElement('span');
  label.className = 'todo-text';
  label.textContent = text;

  const deleteButton = document.createElement('button');
  deleteButton.className = 'delete-button';
  deleteButton.type = 'button';
  deleteButton.setAttribute('aria-label', `Delete ${text}`);
  deleteButton.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6m4-6v6M5.5 7l1 13h11l1-13M9 7V4h6v3"/></svg>';

  checkbox.addEventListener('change', () => {
    item.classList.toggle('is-complete', checkbox.checked);
    updateSummary();
  });

  deleteButton.addEventListener('click', () => {
    item.remove();
    updateSummary();
  });

  item.append(checkbox, label, deleteButton);
  list.append(item);
  updateSummary();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) {
    input.focus();
    return;
  }

  addTodo(text);
  form.reset();
  input.focus();
});

updateSummary();
