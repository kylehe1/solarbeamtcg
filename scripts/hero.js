// hero.js — the big "SOLAR BEAM TCG" banner. All static text.
// Edit the tagline, headline, or the three chips directly below.
//
// To add the hero photo: drop the file in images/hero/ and set HERO_IMG
// to its path, e.g. 'images/hero/table.jpg'. Leave it null to keep the placeholder.
const HERO_IMG = null;

export function heroSection() {
  return `
    <section class="hero">
      <div class="sun"></div>
      <div class="wrap">
        <div class="hero-inner">
          <div>
            <p class="kick">Est. 2026</p>
            <h1 class="word">Solar<br>Beam<br><span class="accw">TCG</span></h1>
            <p class="lede">short description...</p>
            <div class="hero-meta">


            </div>
          </div>
          ${HERO_IMG
            ? `<div class="hero-photo ph"><img src="${HERO_IMG}" alt="Solar Beam TCG"></div>`
            : `<div class="hero-photo ph"><span>hero image — card display / event table</span></div>`}
        </div>
      </div>
    </section>
  `;
}
              // <span class="chip">Sealed Product</span>
              // <span class="chip">Graded Slabs</span>
              // <span class="chip">Singles &amp; Trades</span>