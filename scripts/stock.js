// stock.js — the "Sealed in stock" grid (3 across).
//
// ============================================================
//  THIS IS THE PART YOU EDIT WHEN STOCK CHANGES.
//  Only touch the `products` list below — never the HTML under it.
//
//  Each product is one { ... } line with these fields:
//    ph      → the label shown in the grey placeholder box (used until you add an image)
//    img     → optional path to a real photo, e.g. 'images/stock/booster-box.jpg'
//              Once set, it replaces the placeholder box for that product.
//    title   → product name
//    meta    → the small description line
//    price   → e.g. '$139'  (keep the quotes and the $)
//    status  → the text in the pill, e.g. 'In stock' / 'Low stock' / 'Sold out'
//    low     → true shows an ORANGE dot, false shows a GREEN dot
//
//  To mark something low/sold out:  change `status` and set `low: true`
//  To add a product:                copy a line, change the values
//  To remove a product:             delete its line
//  To add a photo:                  drop the file in images/stock/ and set `img` to its path
// ============================================================

export function stockSection() {
  const products = [
    { ph: 'booster box',       img: null, title: 'Booster Box',       meta: '36 packs · Latest set · Sealed English', price: '$139', status: 'In stock',  low: false },
    { ph: 'elite trainer box', img: null, title: 'Elite Trainer Box', meta: '9 packs + accessories · Sealed',         price: '$54',  status: 'In stock',  low: false },
    { ph: 'collection box',    img: null, title: 'Premium Collection', meta: 'Promo card + 5 packs · Sealed',         price: '$42',  status: 'Low stock', low: true  },
    { ph: 'booster bundle',    img: null, title: 'Booster Bundle',    meta: '6 packs · Sealed English',               price: '$27',  status: 'In stock',  low: false },
    { ph: 'booster tin',       img: null, title: 'Collector Tin',     meta: '4 packs + promo · Sealed',               price: '$29',  status: 'In stock',  low: false },
    { ph: 'booster case',      img: null, title: 'Booster Case',      meta: '6 boxes · Factory sealed',               price: '$780', status: '1 left',    low: true  },
  ];

  return `
    <section class="sect" id="stock">
      <div class="wrap">
        <div class="sechead"><span class="secnum">03</span><h2 class="sectitle">Sealed in stock</h2></div>
        <div class="stockgrid">
          ${products.map((p) => `
            <div class="prod">
              ${p.img
                ? `<div class="ph"><img src="${p.img}" alt="${p.title}"></div>`
                : `<div class="ph"><span>${p.ph}</span></div>`}
              <div class="prodbody">
                <h3 class="pname">${p.title}</h3>
                <p class="pmeta">${p.meta}</p>
                <div class="prodfoot">
                  <span class="price">${p.price}</span>
                  <span class="pill"><span class="dot${p.low ? ' low' : ''}"></span>${p.status}</span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}
