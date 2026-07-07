// site.js — the orchestrator.
// Imports every section, stitches them together inside .site, and
// drops the result into <div id="app"> in index.html.

import { heroSection } from './hero.js';
import { aboutSection } from './about.js';
import { cardsSection } from './cards.js';
import { stockSection } from './stock.js';
import { showsSection } from './shows.js';
import { socialsSection } from './socials.js';
import { footerSection } from './footer.js';

// The top navigation bar. Static, so it lives here rather than in its own file.
function renderNav() {
  return `
    <header class="nav">
      <div class="nav-in">
        <div class="brand"><span class="mark"></span>SOLAR BEAM TCG</div>
        <nav class="navlinks">
          <a href="#about">About</a>
          <a href="#cards">Cards</a>
          <a href="#stock">Stock</a>
          <a href="#shows">Shows</a>
          <a href="#socials">Socials</a>
        </nav>
      </div>
    </header>
  `;
}

// Order here = order on the page. The .site wrapper is required:
// all the color/font variables in styles.css are defined on it.
function renderSite() {
  return `
    <div class="site">
      ${renderNav()}
      ${heroSection()}
      ${aboutSection()}
      ${cardsSection()}
      ${stockSection()}
      ${showsSection()}
      ${socialsSection()}
      ${footerSection()}
    </div>
  `;
}

const app = document.getElementById('app');
if (app) {
  app.innerHTML = renderSite();
}
