import { HEROES, LAST_CHECKED } from './heroes.js';
import { matches, rankPicks, slug } from './counters.js';

const MAX_ENEMIES = 6; // Largest team size, in 6v6
const ROLES = ['Tank', 'Damage', 'Support'];
const $ = (id) => document.getElementById(id);

// The enemy team lives in the address, so a line-up can be bookmarked or shared
const params = new URLSearchParams(location.search);
const fromLink = (params.get('enemies') ?? '').split(',');
const enemies = new Set(HEROES.filter((hero) => fromLink.includes(slug(hero.name))).slice(0, MAX_ENEMIES).map((hero) => hero.name));
let role = 'All';

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

const heroButtons = new Map();
for (const name of ROLES) {
  const group = element('div', 'group');
  group.append(element('h3', '', name));
  const grid = element('div', 'grid');
  for (const hero of HEROES.filter((h) => h.role === name)) {
    const button = element('button', `hero ${name.toLowerCase()}`, hero.name);
    button.type = 'button';
    button.addEventListener('click', () => {
      if (!enemies.delete(hero.name)) enemies.add(hero.name);
      render();
    });
    heroButtons.set(hero, button);
    grid.append(button);
  }
  group.append(grid);
  $('heroes').append(group);
}

const roleButtons = ['All', ...ROLES].map((name) => {
  const button = element('button', '', name);
  button.type = 'button';
  button.addEventListener('click', () => {
    role = name;
    render();
  });
  $('roles').append(button);
  return button;
});

function filterHeroes() {
  for (const [hero, button] of heroButtons) button.hidden = !matches(hero, $('search').value);
  for (const group of document.querySelectorAll('.group')) {
    group.hidden = !group.querySelector('.hero:not([hidden])');
  }
}

function pickCard({ hero, strongAgainst, weakAgainst }) {
  const card = element('li', `pick ${hero.role.toLowerCase()}`);
  const title = element('div', 'title');
  title.append(element('strong', '', hero.name), element('span', 'role', hero.role));
  card.append(title, element('p', 'good', `Strong against ${strongAgainst.join(', ')}`));
  if (weakAgainst.length) card.append(element('p', 'bad', `Watch out for ${weakAgainst.join(', ')}`));
  return card;
}

function render() {
  const full = enemies.size >= MAX_ENEMIES;
  for (const [hero, button] of heroButtons) {
    const chosen = enemies.has(hero.name);
    button.setAttribute('aria-pressed', chosen);
    button.disabled = full && !chosen;
  }
  for (const button of roleButtons) button.setAttribute('aria-pressed', button.textContent === role);
  $('count').textContent = `${enemies.size} of ${MAX_ENEMIES}`;
  $('clear').disabled = enemies.size === 0;
  $('jump').hidden = enemies.size === 0;

  const picks = rankPicks(HEROES, [...enemies], role);
  if (picks.length) {
    const list = element('ol');
    list.append(...picks.map(pickCard));
    $('picks').replaceChildren(list);
  } else {
    $('picks').replaceChildren(element('p', 'empty', enemies.size
      ? `No ${role.toLowerCase()} heroes counter this team. Try another role.`
      : 'Choose at least one enemy hero.'));
  }

  const link = [...enemies].map(slug).join(',');
  history.replaceState(null, '', link ? `?enemies=${link}` : location.pathname);
}

$('search').addEventListener('input', filterHeroes);
$('clear').addEventListener('click', () => {
  enemies.clear();
  render();
});
// Hide the shortcut once the results are on screen
new IntersectionObserver(([entry]) => $('jump').classList.toggle('done', entry.isIntersecting)).observe($('results'));
$('checked').textContent = new Date(`${LAST_CHECKED}T00:00`).toLocaleDateString('en-GB', { dateStyle: 'long' });
render();
