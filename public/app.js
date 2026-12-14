const form = document.querySelector('#form');
const input = document.querySelector('#title');
const status = document.querySelector('#status');
const list = document.querySelector('#tasks');

async function api(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) throw new Error(String(response.status));
  return response.json();
}

const json = (method, data) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data)
});

async function render() {
  const tasks = await api('/api/tasks');
  list.replaceChildren();
  for (const task of tasks) {
    const li = document.createElement('li');
    li.textContent = task.title + (task.done ? ' — виконано' : '');
    if (!task.done) {
      const btn = document.createElement('button');
      btn.textContent = 'Завершити ' + task.title;
      btn.onclick = async () => {
        try {
          await api('/api/tasks/' + task.id, json('PATCH', { done: true }));
          await render();
        } catch {
          status.textContent = 'Помилка завершення';
        }
      };
      li.append(' ', btn);
    }
    list.append(li);
  }
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  try {
    await api('/api/tasks', json('POST', { title: input.value }));
    input.value = '';
    await render();
    status.textContent = 'Завдання додано';
  } catch (error) {
    status.textContent = error.message === '400'
      ? 'Некоректна назва' : 'Помилка сервера';
  }
});

render().catch(() => { status.textContent = 'Помилка завантаження'; });