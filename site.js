// Preserve the original gateway for direct visits, but never interrupt a reader.
const timer = document.querySelector('.timer');
if (!location.hash && document.visibilityState === 'visible') {
  timer.hidden = false;
  let seconds = 30;
  const interval = setInterval(() => {
    timer.querySelector('b').textContent = --seconds;
    if (seconds === 0) {
      clearInterval(interval);
      location.replace('https://softetudes.fr/');
    }
  }, 1000);
  function stay() {
    clearInterval(interval);
    timer.hidden = true;
  }
  timer.querySelector('button').addEventListener('click', stay);
  for (const event of ['scroll', 'hashchange', 'keydown', 'pagehide']) {
    window.addEventListener(event, stay, { once: true });
  }
  document.addEventListener('visibilitychange', stay, { once: true });
  document.querySelector('main').addEventListener('click', stay, { once: true });
}

const picker = document.querySelector('.switch');
const choices = [...picker.querySelectorAll('button')];
function showExample(selected) {
  for (const button of choices) {
    const active = selected === button;
    button.setAttribute('aria-pressed', String(active));
    document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
  }
}
choices.forEach(button => button.addEventListener('click', () => showExample(button)));
showExample(choices[0]);
picker.hidden = false;

const search = document.querySelector('#catalogue input');
const statusLine = document.querySelector('#count');
const normalize = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const groups = [...document.querySelectorAll('.families details')].map(element => {
  const title = element.querySelector('summary').firstChild.textContent;
  const tools = [...element.querySelectorAll('li')].map(row => ({ row, text: normalize(title + ' ' + row.textContent) }));
  return { element, tools, badge: element.querySelector('summary span') };
});
function filter() {
  const query = normalize(search.value);
  const words = query.split(' ');
  let found = 0, families = 0;
  for (const { element, tools, badge } of groups) {
    let count = 0;
    for (const { row, text } of tools) {
      row.hidden = !words.every(word => text.includes(word));
      if (!row.hidden) count++;
    }
    element.hidden = count === 0;
    element.open = Boolean(query && count);
    badge.textContent = count;
    found += count;
    if (count) families++;
  }
  statusLine.textContent = found
    ? found + (found > 1 ? ' outils' : ' outil') + ' · ' + families + (families > 1 ? ' familles' : ' famille')
    : 'Aucun outil trouvé. Essayez un autre terme.';
}
search.hidden = false;
search.addEventListener('input', filter);
filter();
