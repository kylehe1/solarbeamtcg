// shows.js — the "Where to find us" section: two columns.
// Edit the `upcoming` and `past` lists. When a show is over, move its
// line from `upcoming` to `past`.
//
// Fields: date (use <br> between month and day, e.g. 'AUG<br>16'),
//         title, location.

export function showsSection() {
  const upcoming = [
    { date: 'AUG<br>16', title: 'Regional Card Expo',       location: 'Columbus, OH · Table 24' },
    { date: 'SEP<br>07', title: 'Midwest Collectibles Show', location: 'Chicago, IL · Booth C-12' },
    { date: 'OCT<br>19', title: 'Fall TCG Con',             location: 'Indianapolis, IN' },
  ];

  const past = [
    { date: 'JUN<br>21', title: 'Summer Slab Fest',   location: 'Cleveland, OH' },
    { date: 'MAY<br>10', title: 'Spring Card Meetup',  location: 'Columbus, OH' },
    { date: 'MAR<br>02', title: 'Winter Trade Days',   location: 'Detroit, MI' },
  ];

  // Builds one column of rows. `isPast` adds the greyed-out styling.
  const column = (shows, isPast) => shows.map((s) => `
    <div class="show">
      <div class="date${isPast ? ' past' : ''}">${s.date}</div>
      <div>
        <h3 class="sname">${s.title}</h3>
        <p class="sloc">${s.location}</p>
      </div>
    </div>
  `).join('');

  return `
    <section class="sect band" id="shows">
      <div class="wrap">
        <div class="sechead"><span class="secnum">04</span><h2 class="sectitle">Where to find us</h2></div>
        <div class="shows">
          <div>
            <p class="colh">Upcoming shows</p>
            ${column(upcoming, false)}
          </div>
          <div>
            <p class="colh">Past shows</p>
            ${column(past, true)}
          </div>
        </div>
      </div>
    </section>
  `;
}
