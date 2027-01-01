const APP_NAME = 'Kazi Kesho';
document.querySelector('#app-name').textContent = APP_NAME;

const tasks = [];
const form = document.querySelector('#task-form');
const list = document.querySelector('#task-list');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = form.elements.title.value.trim();
  if (!title) return;
  tasks.push(title);
  form.reset();
  render();
});

const search = document.querySelector('#search');
const message = document.querySelector('#message');
let timer;
search.addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(render, 300);
});

function render() {
  const text = search.value.trim().toLowerCase();
  const visibleTasks = tasks.filter((title) => title.toLowerCase().includes(text));
  message.textContent = visibleTasks.length === 0 ? 'No tasks found.' : '';
  list.replaceChildren(...visibleTasks.map((title) => {
    const li = document.createElement('li');
    li.textContent = title;
    return li;
  }));
}

document.querySelector('#year').textContent = new Date().getFullYear();
