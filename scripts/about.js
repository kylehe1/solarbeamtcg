// about.js — the "About us" section: two intro paragraphs and the
// three team members. Edit the paragraph text directly, and edit the
// `team` list to change names, roles, or bios.
//
// Photos: to add the team/event-table photo, drop the file in images/about/
// and set ABOUT_IMG to its path. For a member's photo, drop the file in
// images/team/ and set that member's `img` field. Leave null to keep placeholders.
const ABOUT_IMG = null;

export function aboutSection() {
  const team = [
    {
      name: 'Jim',
      role: 'Sealed &amp; Singles',
      bio: 'Knows every set by heart and can price a booster box in his sleep. Runs the sealed inventory.',
      img: null,
    },
    {
      name: 'Alex',
      role: 'Grading &amp; Authentication',
      bio: 'The careful eye of the group. Handles condition, grading submissions, and slab verification.',
      img: null,
    },
    {
      name: 'Matt',
      role: 'Events &amp; Trades',
      bio: 'The face at the table. Coordinates shows, meetups, and the trades that make it fun.',
      img: null,
    },
  ];

  return `
    <section class="sect" id="about">
      <div class="wrap">
        <div class="sechead"><span class="secnum">01</span><h2 class="sectitle">About us</h2></div>
        <div class="about">
          <div>
            <p class="p">Solar Beam TCG started the way most good things do — three friends, a shoebox of cards, and way too many late-night pack openings. What began as trading among ourselves grew into a small operation built on fair prices, straight talk, and a genuine love of the hobby.</p>
            <p class="p" style="margin-top:20px">We deal in sealed product, graded slabs, and singles, and we bring a rotating case of our best cards to shows across the region. No gimmicks — just cards, and people who actually care about them.</p>
          </div>
          ${ABOUT_IMG
            ? `<div class="aboutimg ph"><img src="${ABOUT_IMG}" alt="Solar Beam TCG team"></div>`
            : `<div class="aboutimg ph"><span>team / event-table photo</span></div>`}
        </div>
        <div class="team">
          ${team.map((m) => `
            <div class="member">
              ${m.img
                ? `<div class="ph"><img src="${m.img}" alt="${m.name}"></div>`
                : `<div class="ph"><span>photo</span></div>`}
              <h3 class="mname">${m.name}</h3>
              <span class="mrole">${m.role}</span>
              <p class="mbio">${m.bio}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}
