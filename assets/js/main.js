// Header rule once the utility strip has scrolled away
const header = document.querySelector('.header');
const topbar = document.querySelector('.topbar');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > Math.max(topbar.offsetHeight, 8));
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  if (open) closeSearch();
  toggle.setAttribute('aria-expanded', open);
  nav.classList.toggle('is-open', open);
  document.body.classList.toggle('menu-open', open);
});

// Dropdowns: click to open (keyboard + touch), close others
const items = document.querySelectorAll('.nav__item');
const closeDropdowns = () => items.forEach(i => {
  i.classList.remove('is-open');
  i.querySelector('.nav__caret')?.setAttribute('aria-expanded', 'false');
});
items.forEach(item => {
  const btn = item.querySelector('.nav__caret');
  if (!btn) return;
  btn.addEventListener('click', e => {
    e.stopPropagation();
    const open = !item.classList.contains('is-open');
    closeDropdowns();
    item.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open);
  });
});
document.addEventListener('click', e => {
  if (!e.target.closest('.nav__item')) closeDropdowns();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeDropdowns();
});

// News filter
const chips = document.querySelectorAll('.chip');
const posts = document.querySelectorAll('.post');
chips.forEach(chip => chip.addEventListener('click', () => {
  chips.forEach(c => c.classList.toggle('is-active', c === chip));
  const f = chip.dataset.filter;
  posts.forEach(p => p.classList.toggle('is-hidden', f !== 'all' && !p.dataset.cat.split(' ').includes(f)));
}));
// A link like aktuelles.html#informatik opens the list already filtered
const applyHashFilter = () => {
  const wanted = decodeURIComponent(location.hash.slice(1));
  const chip = wanted && [...chips].find(c => c.dataset.filter === wanted);
  if (!chip) return;
  chip.click();
  chip.closest('section')?.scrollIntoView();
};
applyHashFilter();
window.addEventListener('hashchange', applyHashFilter);

// Close mobile menu after following a link (anchors on the same page)
const closeMenu = () => {
  toggle.setAttribute('aria-expanded', 'false');
  nav.classList.remove('is-open');
  document.body.classList.remove('menu-open');
  closeDropdowns();
};
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

// Search panel: jump to any page or section of the site
const searchToggle = document.querySelector('.search-toggle');
const search = document.getElementById('search');
const finder = search.querySelector('.finder');
const finderInput = finder.querySelector('input');
const finderResults = finder.querySelector('.finder__results');
const fold = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const menuEntries = [...nav.querySelectorAll('a')].map(a => {
  const parent = a.closest('.dropdown') && a.closest('.nav__item').querySelector('.nav__link').textContent;
  const group = a.closest('.dropdown__group')?.querySelector(':scope > h4')?.textContent;
  return { href: a.getAttribute('href'), label: a.textContent, context: [parent, group].filter(Boolean).join(' › ') };
});
// Sections that are not in the menu but should still be found by search
const deepEntries = [
  ['Bewerbungsunterlagen', 'mint-freundliche-schule.html#bewerbung-mint-freundliche-schule', 'Schulen › MINT-freundliche Schule'],
  ['Geehrte Schulen', 'mint-freundliche-schule.html#geehrte-schulen', 'Schulen › MINT-freundliche Schule'],
  ['Ehrungspartner', 'mint-freundliche-schule.html#ehrungspartner', 'Schulen › MINT-freundliche Schule'],
  ['Self-Assessment – Schnelltest', 'mint-freundliche-schule.html#self-assessment-mint', 'Schulen › MINT-freundliche Schule'],
  ['Bewerbungsunterlagen', 'digitale-schule.html#bewerbung-digitale-schule', 'Schulen › Digitale Schule'],
  ['Geehrte Schulen', 'digitale-schule.html#geehrte-digitale-schulen', 'Schulen › Digitale Schule'],
  ['Ehrungspartner', 'digitale-schule.html#partner-digitale-schule', 'Schulen › Digitale Schule'],
  ['Self-Assessment – Schnelltest', 'digitale-schule.html#self-assessment-digital', 'Schulen › Digitale Schule'],
  ['Türschilder bestellen', 'schulen.html#tuerschilder', 'Schulen'],
  ['Mitglieder-Portraits', 'mitglied-werden.html#mitglieder-portraits', 'Mitmachen › Mitglied werden'],
  ['Fach- und Wissensgesellschaften', 'mitglied-werden.html#fach-und-wissensgesellschaften', 'Mitmachen › Mitglied werden'],
  ['Freiwillige Mitarbeit', 'freiwillige-mitarbeit.html', 'Mitmachen'],
  ['Online-MINT-Community', 'online-community.html', 'Mitmachen'],
  ['Ehrenvorsitz', 'ueber-uns.html#ehrenvorsitz', 'Über uns'],
  ['STEM (english summary)', 'ueber-uns.html#stem', 'Über uns'],
  ['Alle Portraits und Interviews', 'portraits.html', 'Mitmachen'],
  ['Schulberatung nach Bundesland', 'schulberatung.html', 'Schulen'],
  ['MINT-Reporting', 'mint-reporting.html', 'Aktuelles › MINT-Report'],
  ['Presse', 'kontakt.html#presse', 'Kontakt'],
  ['Impressum', 'rechtliches/impressum.html', 'Rechtliches'],
  ['Datenschutz', 'rechtliches/datenschutz.html', 'Rechtliches'],
  ['Disclaimer', 'rechtliches/disclaimer.html', 'Rechtliches'],
  ['Icons, Logos, Flyer', 'icons-logos-flyer.html', 'Kontakt'],
  ['Merchandising und Shop', 'shop.html', 'Kontakt'],
].map(([label, href, context]) => ({ label, href, context }));
const entries = [...menuEntries, ...deepEntries]
  .filter((e, i, all) => all.findIndex(o => o.href === e.href && o.label === e.label) === i)
  .map(e => ({ ...e, text: fold(`${e.label} ${e.context}`) }));
const popular = ['schulen.html', 'schulen.html#faq', 'mitglied-werden.html', 'mitmachen.html', 'events.html', 'kontakt.html']
  .map(href => entries.find(e => e.href === href)).filter(Boolean);

const renderResults = () => {
  const terms = fold(finderInput.value).split(/\s+/).filter(Boolean);
  const hits = terms.length ? entries.filter(e => terms.every(t => e.text.includes(t))).slice(0, 9) : popular;
  const heading = document.createElement('p');
  heading.className = 'finder__heading';
  heading.textContent = terms.length ? `${hits.length} Treffer` : 'Häufig gesucht';
  finderResults.replaceChildren(heading, ...hits.map(e => {
    const a = document.createElement('a');
    a.href = e.href;
    a.textContent = e.label;
    if (e.context) {
      const small = document.createElement('small');
      small.textContent = e.context;
      a.append(small);
    }
    return a;
  }));
  if (!hits.length) {
    heading.remove();
    const empty = document.createElement('p');
    empty.className = 'finder__empty';
    empty.textContent = 'Keine Treffer im Menü. Versuchen Sie ein anderes Stichwort.';
    finderResults.append(empty);
  }
};
const openSearch = () => {
  closeMenu();
  search.hidden = false;
  searchToggle.setAttribute('aria-expanded', 'true');
  searchToggle.setAttribute('aria-label', 'Suche schließen');
  renderResults();
  finderInput.focus();
};
function closeSearch() {
  if (search.hidden) return;
  search.hidden = true;
  searchToggle.setAttribute('aria-expanded', 'false');
  searchToggle.setAttribute('aria-label', 'Suche öffnen');
}
searchToggle.addEventListener('click', () => (search.hidden ? openSearch() : closeSearch()));
finderInput.addEventListener('input', renderResults);
finder.addEventListener('submit', e => {
  e.preventDefault();
  finderResults.querySelector('a')?.click();
});
finder.addEventListener('keydown', e => {
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
  e.preventDefault();
  const links = [finderInput, ...finderResults.querySelectorAll('a')];
  const at = links.indexOf(document.activeElement);
  links[(at + (e.key === 'ArrowDown' ? 1 : links.length - 1)) % links.length].focus();
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || search.hidden) return;
  closeSearch();
  searchToggle.focus();
});
finderResults.addEventListener('click', e => {
  if (!e.target.closest('a')) return;
  finderInput.value = '';
  closeSearch();
});
document.addEventListener('click', e => {
  if (!e.target.closest('#search, .search-toggle')) closeSearch();
});

// Sub navigation: highlight the chapter in view
const subLinks = document.querySelectorAll('.subnav a');
if (subLinks.length) {
  const byId = new Map([...subLinks].map(a => [a.hash.slice(1), a]));
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      subLinks.forEach(a => a.classList.remove('is-active'));
      const link = byId.get(entry.target.id);
      link.classList.add('is-active');
      // Keep the active pill visible by moving only the pill row: scrollIntoView here
      // would interrupt the page scroll the visitor is in the middle of
      const row = link.parentElement;
      const left = row.scrollLeft + link.getBoundingClientRect().left - row.getBoundingClientRect().left - (row.clientWidth - link.offsetWidth) / 2;
      row.scrollTo({ left, behavior: 'auto' });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  byId.forEach((_, id) => spy.observe(document.getElementById(id)));
}

// Hero mosaic: a sliding puzzle that solves itself into the final layout
const mosaic = document.querySelector('.mosaic');
if (mosaic && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const SIZE = 100, COLS = 4, MOVES = 14, SLIDE = 150, PAUSE = 10;
  const tiles = [...mosaic.querySelectorAll(':scope > .tile')];
  const place = (tile, x, y) => tile.setAttribute('transform', `translate(${x} ${y})`);
  const xy = slot => [(slot % COLS) * SIZE, Math.floor(slot / COLS) * SIZE];
  const neighbours = slot => [slot - COLS, slot + COLS, slot % COLS ? slot - 1 : -1, slot % COLS < COLS - 1 ? slot + 1 : -1]
    .filter(n => n >= 0 && n < tiles.length);

  // Take the last tile out, then scramble with legal moves so the replay is a real solution
  const board = tiles.slice();
  const last = tiles.length - 1;
  const missing = board[last];
  board[last] = null;
  missing.classList.add('is-missing');
  const moves = [];
  let empty = last, previous = -1;
  for (let i = 0; i < MOVES; i++) {
    const options = neighbours(empty).filter(n => n !== previous);
    const from = options[Math.floor(Math.random() * options.length)];
    moves.push({ tile: board[from], home: from, away: empty });
    board[empty] = board[from];
    board[from] = null;
    previous = empty;
    empty = from;
  }
  board.forEach((tile, slot) => tile && place(tile, ...xy(slot)));

  const ease = t => (t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
  const slide = ({ tile, home, away }) => new Promise(done => {
    const [x0, y0] = xy(away), [x1, y1] = xy(home);
    let start;
    const frame = now => {
      start ??= now;
      const t = Math.min((now - start) / SLIDE, 1), k = ease(t);
      place(tile, x0 + (x1 - x0) * k, y0 + (y1 - y0) * k);
      if (t < 1) requestAnimationFrame(frame);
      else setTimeout(done, PAUSE);
    };
    requestAnimationFrame(frame);
  });
  // Solve only once the mosaic is on screen: on phones it sits below the headline
  const solve = async () => {
    for (const move of moves.reverse()) await slide(move);
    missing.classList.replace('is-missing', 'is-placed');
  };
  const watcher = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    watcher.disconnect();
    setTimeout(solve, 250);
  }, { threshold: .4 });
  watcher.observe(mosaic);
}

// Section links (page.html#section): once everything has loaded, line the target up again
// in case late content moved it
window.addEventListener('load', () => {
  const target = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target && window.scrollY > 0) target.scrollIntoView({ behavior: 'auto' });
});

document.getElementById('year').textContent = new Date().getFullYear();
