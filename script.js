// Theme toggle and persistence
const THEME_KEY = 'theme';
const themeToggle = document.getElementById('theme-toggle');

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  if (themeToggle) themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved || (prefersDark ? 'dark' : 'light');
  applyTheme(theme);
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  });
}

// Initialize theme on load
initTheme();

// Todo app behavior
const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const emptyState = document.getElementById('empty-state');

function updateEmptyState() {
  if (emptyState) {
    emptyState.style.display = list.children.length === 0 ? 'block' : 'none';
  }
}

updateEmptyState();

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
    <button class="delete-btn" type="button" aria-label="Delete task: ${text}">✕</button>
  `;

  const toggle = item.querySelector('.toggle-complete');
  toggle.addEventListener('change', () => {
    item.classList.toggle('completed', toggle.checked);
  });

  item.querySelector('.delete-btn').addEventListener('click', () => {
    item.classList.add('removing');
    item.addEventListener('animationend', () => {
      item.remove();
      updateEmptyState();
    }, { once: true });
  });

  list.appendChild(item);
  updateEmptyState();
  input.value = '';
  input.focus();
});
