// Shared site header: include it with <script src="assets/js/header.js"></script> where the header should appear.
// It replaces its own <script> tag synchronously, so main.js (loaded at the end of <body>) finds it.
// The current menu item is derived from the page file name and takes the page colour (body class t-*).
(() => {
  const sectionOf = {
    'schulen.html': 'schulen',
    'mint-freundliche-schule.html': 'schulen',
    'digitale-schule.html': 'schulen',
    'mitmachen.html': 'mitmachen',
    'mitglied-werden.html': 'mitmachen',
    'events.html': 'aktuelles',
    'mint-report.html': 'aktuelles',
    'ueber-uns.html': 'ueber-uns',
    'kontakt.html': 'kontakt',
  };
  // Pages in a sub-folder belong to the menu item of that folder
  const folders = {
    news: 'aktuelles',
    interviews: 'mitmachen',
    mitglieder: 'mitmachen',
    ehrenamt: 'mitmachen',
    'mint-freundliche-schulen': 'schulen',
    'digitale-schulen': 'schulen',
    rechtliches: null,
  };
  // Generated pages next to index.html are recognised by their file name
  const prefixes = [
    [/^schulberatung/, 'schulen'],
    [/^(portraits|freiwillige-|online-community)/, 'mitmachen'],
    [/^(aktuelles|mint-reporting)/, 'aktuelles'],
    [/^(icons-logos-flyer|shop)/, 'kontakt'],
  ];
  const [folder, page = 'index.html'] = location.pathname.split('/').slice(-2).map(part => part || undefined);
  const current = folder in folders
    ? folders[folder]
    : sectionOf[page] || prefixes.find(([test]) => test.test(page))?.[1];
  const pageTone = [...document.body.classList].find(c => c.startsWith('t-'));

  // Default tone for each menu item; the current one switches to the page tone
  const item = (section, tone) => {
    const isCurrent = section === current;
    return `nav__item ${isCurrent && pageTone ? pageTone : tone}${isCurrent ? ' is-current' : ''}`;
  };

  document.currentScript.outerHTML = `
  <header class="header" id="top">
    <div class="topbar">
      <div class="container topbar__inner">
        <ul class="topbar__links">
          <li><a href="kontakt.html#presse">Presse</a></li>
          <li><a href="online-community.html">Online-Community</a></li>
          <li><a href="icons-logos-flyer.html">Icons, Logos, Flyer</a></li>
          <li><a href="shop.html">Shop</a></li>
        </ul>
        <ul class="topbar__links">
          <li><a href="ueber-uns.html#stem" lang="en">English</a></li>
          <li><a href="https://www.linkedin.com/company/mintzukunftschaffen/" rel="noopener">LinkedIn</a></li>
          <li><a href="https://www.instagram.com/mintzukunft/" rel="noopener">Instagram</a></li>
        </ul>
      </div>
    </div>

    <div class="container header__main">
      <a class="brand" href="index.html" aria-label="MINT Zukunft schaffen – Startseite">
        <img src="assets/mint-logo.png" alt="" width="876" height="360">
      </a>

      <nav class="nav" id="nav" aria-label="Hauptmenü">
        <ul class="nav__list">
          <li class="${item('schulen', 't-gold')}">
            <a class="nav__link" href="schulen.html">Schulen</a>
            <button class="nav__caret" aria-expanded="false" aria-label="Untermenü Schulen"></button>
            <div class="dropdown">
              <div class="dropdown__group">
                <h4>Auszeichnungen</h4>
                <div class="flyout">
                  <a href="mint-freundliche-schule.html">MINT-freundliche Schule</a>
                  <a href="digitale-schule.html">Digitale Schule</a>
                  <a href="schulen.html#landkarte">Geehrte Schulen auf der Karte</a>
                </div>
              </div>
              <div class="dropdown__group">
                <h4>Service für Schulen</h4>
                <div class="flyout">
                  <a href="schulen.html#faq">Fragen und Antworten</a>
                  <a href="schulen.html#ansprechpartner">Ansprechpartner in den Ländern</a>
                  <a href="schulen.html#mint-max-angebote">MINT-Max Schulangebote</a>
                </div>
              </div>
            </div>
          </li>
          <li class="${item('mitmachen', 't-teal')}">
            <a class="nav__link" href="mitmachen.html">Mitmachen</a>
            <button class="nav__caret" aria-expanded="false" aria-label="Untermenü Mitmachen"></button>
            <div class="dropdown">
              <a href="mitmachen.html">MINT-Botschafter werden</a>
              <a href="mitglied-werden.html">Mitglied werden</a>
              <a href="mitglied-werden.html#mitglieder">Unsere Mitglieder</a>
              <a href="mitmachen.html#portraits">Portraits</a>
              <a href="mitmachen.html#mint-hubs">MINT-HUBs</a>
            </div>
          </li>
          <li class="${item('aktuelles', 't-petrol')}">
            <a class="nav__link" href="aktuelles.html">Aktuelles</a>
            <button class="nav__caret" aria-expanded="false" aria-label="Untermenü Aktuelles"></button>
            <div class="dropdown">
              <a href="aktuelles.html">Neuigkeiten</a>
              <a href="events.html">Events</a>
              <a href="mint-report.html">MINT-Report</a>
            </div>
          </li>
          <li class="${item('ueber-uns', 't-mint')}">
            <a class="nav__link" href="ueber-uns.html">Über uns</a>
            <button class="nav__caret" aria-expanded="false" aria-label="Untermenü Über uns"></button>
            <div class="dropdown dropdown--right">
              <a href="ueber-uns.html#verein">Der Verein</a>
              <a href="ueber-uns.html#vorstand">Vorstand</a>
              <a href="kontakt.html#team">Team der Geschäftsstelle</a>
              <a href="ueber-uns.html#schirmherrschaft">Schirmherrschaft</a>
              <a href="ueber-uns.html#code-of-mint">Code of MINT</a>
            </div>
          </li>
          <li class="${item('kontakt', 't-mint')}"><a class="nav__link" href="kontakt.html">Kontakt</a></li>
        </ul>
      </nav>

      <button class="search-toggle" aria-expanded="false" aria-controls="search" aria-label="Suche öffnen">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>
      </button>

      <button class="menu-toggle" aria-expanded="false" aria-controls="nav">
        <span></span><span></span><span class="sr">Menü</span>
      </button>
    </div>

    <div class="search" id="search" hidden>
      <div class="container">
        <form class="finder" role="search">
          <label class="finder__label" for="finder-input">Wohin möchten Sie?</label>
          <input id="finder-input" type="search" placeholder="z. B. Bewerbung, Vorstand, Events" autocomplete="off">
          <div class="finder__results"></div>
        </form>
      </div>
    </div>
  </header>`;
})();
