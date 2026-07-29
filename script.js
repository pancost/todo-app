const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  const item = document.createElement('li');
  item.innerHTML = `
    <label class="todo-item">
      <input class="toggle-complete" type="checkbox" />
      <span>${text}</span>
    </label>
    <button class="delete-btn" type="button">Delete</button>
  `;

  const toggle = item.querySelector('.toggle-complete');
  toggle.addEventListener('change', () => {
    item.classList.toggle('completed', toggle.checked);
  });

  item.querySelector('.delete-btn').addEventListener('click', () => {
    item.remove();
  });

  list.appendChild(item);
  input.value = '';
  input.focus();
});
