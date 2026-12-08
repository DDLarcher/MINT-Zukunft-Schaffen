// Shared site footer: include it with <script src="assets/js/footer.js"></script> where the footer should appear.
// It replaces its own <script> tag synchronously, before main.js runs.
document.currentScript.outerHTML = `
  <footer class="footer">
    <div class="container footer__inner">
      <div class="footer__brand">
        <a class="brand" href="index.html" aria-label="MINT Zukunft schaffen – Startseite">
          <img src="assets/mint-logo.png" alt="" width="876" height="360">
        </a>
        <p>Wir machen MINT!</p>
      </div>
      <div>
        <h4>Allgemeines</h4>
        <a href="kontakt.html#team">Kontakt</a>
        <a href="kontakt.html#presse">Presse</a>
        <a href="rechtliches/impressum.html">Impressum</a>
        <a href="rechtliches/datenschutz.html">Datenschutz</a>
        <a href="rechtliches/disclaimer.html">Disclaimer</a>
      </div>
      <div>
        <h4>Folgen</h4>
        <a href="https://facebook.com/mintzukunftschaffen" rel="noopener">Facebook</a>
        <a href="https://vimeo.com/mintzukunft" rel="noopener">Vimeo</a>
        <a href="https://www.linkedin.com/company/mintzukunftschaffen/" rel="noopener">LinkedIn</a>
        <a href="https://www.instagram.com/mintzukunft/" rel="noopener">Instagram</a>
      </div>
    </div>
    <div class="container footer__base">
      <span>© <span id="year">${new Date().getFullYear()}</span> MINT Zukunft schaffen!</span>
      <a href="${location.pathname}#top">Nach oben ↑</a>
    </div>
  </footer>`;
