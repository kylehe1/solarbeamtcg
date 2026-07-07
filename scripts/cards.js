// cards.js — the "Most valuable cards" grid (4 across).
// To update: edit the `cards` list. Add an object to add a card,
// delete one to remove it. Fields: title, grade (the PSA/BGS badge),
// meta (small description line), price, img (optional card scan).
//
// To add a photo: drop the file in images/cards/ and set that card's
// `img` to its path, e.g. 'images/cards/emberwing-drake.jpg'. Leave null
// to keep the placeholder.

export function cardsSection() {
  const cards = [
    { title: 'Emberwing Drake', grade: 'PSA 10',  meta: '1st Edition Holo · Vintage', price: '$4,200', img: null },
    { title: 'Tempest Serpent', grade: 'PSA 9',   meta: 'Shadowless Holo',            price: '$1,850', img: null },
    { title: 'Aurora Fox',      grade: 'BGS 9.5', meta: 'Full Art · Alt Print',       price: '$980',   img: null },
    { title: 'Voltfang',        grade: 'PSA 10',  meta: 'Promo · Gold Star',          price: '$1,320', img: null },
  ];

  return `
    <section class="sect band" id="cards">
      <div class="wrap">
        <div class="sechead"><span class="secnum">02</span><h2 class="sectitle">Most valuable cards</h2></div>
        <div class="cardgrid">
          ${cards.map((c) => `
            <div class="slab">
              ${c.img
                ? `<div class="ph"><img src="${c.img}" alt="${c.title}"></div>`
                : `<div class="ph"><span>card scan</span></div>`}
              <div class="slabhead"><h3 class="cname">${c.title}</h3><span class="grade">${c.grade}</span></div>
              <p class="cmeta">${c.meta}</p>
              <span class="price">${c.price}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}
