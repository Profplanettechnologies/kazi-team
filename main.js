const APP_NAME = 'Kazi Team Pro';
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

function render() {
  list.replaceChildren(...tasks.map((title) => {
    const li = document.createElement('li');
    li.textContent = title;
    return li;
  }));
}

document.querySelector('#year').textContent = new Date().getFullYear();
