const views = [...document.querySelectorAll('.view')];
const breadcrumbs = document.querySelector('#breadcrumbs');
const path = ['Home'];
const labels = { home: 'Home', signup: 'Create profile', dashboard: 'Your dashboard', streams: 'Explore streams', workspace: 'Mid-11th workspace' };
const truth = {
  Science: 'Science can be a wonderful fit if you like building ideas step by step. If you add JEE or NEET, expect a longer syllabus, frequent practice, and moments when one missing foundation makes the next chapter harder. That is not a reason to avoid it—it is a reason to begin with your eyes open.',
  Commerce: 'Commerce is not a fallback. It can be a strong home for students curious about money, business, markets, and how organisations work. The best next step is to talk with students taking the subjects your school actually offers.',
  Humanities: 'Humanities asks you to read, question, write, and make sense of people and society. It can lead to wide-ranging fields. Do not let a narrow idea of “good streams” make the decision for you.'
};
function showView(id) {
  views.forEach(view => view.classList.toggle('active', view.id === id));
  const label = labels[id] || id;
  if (path.at(-1) !== label) path.push(label);
  breadcrumbs.textContent = path.join('  /  ');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => showView(button.dataset.view)));
document.querySelector('#profileForm').addEventListener('submit', event => {
  event.preventDefault();
  const name = document.querySelector('#profileName').value.trim();
  const grade = document.querySelector('#grade').value;
  document.querySelector('#greeting').textContent = `${name.toUpperCase() || 'YOUR'} / CLASS ${grade} / YOUR PERSONAL DASHBOARD`;
  showView('dashboard');
});
document.querySelector('#resetButton').addEventListener('click', () => { path.splice(1); showView('home'); });
document.querySelectorAll('[data-stream]').forEach(button => button.addEventListener('click', () => {
  const name = button.dataset.stream;
  const panel = document.querySelector('#truthPanel');
  panel.innerHTML = `<p class="eyebrow">THE HONEST PICTURE / ${name.toUpperCase()}</p><h3>Before you choose ${name}</h3><p>${truth[name]}</p><button class="primary small" data-view="dashboard">I’m ready to keep exploring →</button>`;
  panel.hidden = false;
  panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
  panel.querySelector('[data-view]').addEventListener('click', () => showView('dashboard'));
}));
function toggle(id) { const el = document.querySelector(`#${id}`); el.hidden = !el.hidden; }
document.querySelector('#mascotButton').addEventListener('click', () => toggle('mascotMessage'));
document.querySelector('#taskToggle').addEventListener('click', () => toggle('taskPanel'));
document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => document.querySelector(`#${button.dataset.close}`).hidden = true));
document.querySelector('#taskForm').addEventListener('submit', event => { event.preventDefault(); const input = document.querySelector('#taskInput'); const text = input.value.trim(); if (!text) return; const item = document.createElement('li'); item.innerHTML = `<label><input type="checkbox" /> ${text}</label>`; document.querySelector('#taskList').append(item); input.value = ''; });
document.querySelector('#taskList').addEventListener('change', event => { if (event.target.matches('input')) event.target.closest('li').classList.toggle('done', event.target.checked); });
