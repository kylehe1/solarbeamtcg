// socials.js — the "Find us online" row.
// Edit the `socials` list. Fields: icon (2-3 letters in the badge),
// platform (label), handle.

export function socialsSection() {
  const socials = [
    { icon: 'IG', platform: 'Instagram',   handle: '@solarbeamtcg' },
    { icon: 'TT', platform: 'TikTok',      handle: '@solarbeamtcg' },
    { icon: 'X',  platform: 'X / Twitter', handle: '@solarbeamtcg' },
    { icon: 'DC', platform: 'Discord',     handle: 'Solar Beam TCG' },
    { icon: 'eB', platform: 'eBay',        handle: 'solarbeam-tcg' },
  ];

  return `
    <section class="sect" id="socials">
      <div class="wrap">
        <div class="sechead"><span class="secnum">05</span><h2 class="sectitle">Find us online</h2></div>
        <div class="socialrow">
          ${socials.map((s) => `
            <div class="social">
              <span class="sicon">${s.icon}</span>
              <div>
                <p class="plat">${s.platform}</p>
                <p class="handle">${s.handle}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}
