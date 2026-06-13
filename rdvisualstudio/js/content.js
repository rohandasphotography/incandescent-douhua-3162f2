// Loads site.json and populates editable fields on every page
fetch('/_data/site.json')
  .then(r => r.json())
  .then(d => {
    // HERO
    const t1 = document.getElementById('hero-t1');
    const t2 = document.getElementById('hero-t2');
    const t3 = document.getElementById('hero-t3');
    const loc = document.getElementById('hero-loc');
    const sub = document.getElementById('hero-sub');
    if (t1) t1.textContent = d.hero.title_gold_1;
    if (t2) t2.textContent = d.hero.title_normal;
    if (t3) t3.textContent = d.hero.title_gold_2;
    if (loc) loc.textContent = '— ' + d.hero.location_line;
    if (sub) sub.textContent = d.hero.subtitle;

    // CREDENTIALS
    const strip = document.getElementById('cred-strip');
    if (strip && d.credentials) {
      strip.innerHTML = d.credentials.map(c => `
        <div class="ci${c.highlight ? ' cihl' : ''}">
          <div class="cit">${c.title}</div>
          <div class="cis">${c.subtitle}</div>
        </div>`).join('');
    }

    // ABOUT BIO
    const bio = document.getElementById('about-bio');
    if (bio) bio.textContent = d.about.bio;

    // CONTACT
    const email = document.querySelectorAll('.site-email');
    const avail = document.getElementById('site-avail');
    email.forEach(el => { el.textContent = d.contact.email; el.href = 'mailto:' + d.contact.email; });
    if (avail) avail.textContent = d.contact.availability;

    // VIDEOS
    const vgrid = document.getElementById('video-grid');
    if (vgrid && d.videos) {
      vgrid.innerHTML = d.videos.map(v => {
        const id = v.url.split('youtu.be/')[1] || v.url.split('v=')[1] || '';
        return `
        <div class="vc">
          <div class="vt" onclick="openLink('${v.url}')">
            <div class="vlbl">${v.title}</div>
            <div class="vplay">▶</div>
          </div>
          <div class="vi">
            <div class="vnm">${v.title}</div>
            <div class="vsub">${v.subtitle}</div>
          </div>
        </div>`;
      }).join('');
    }
  })
  .catch(() => {
    // Falls back to hard-coded content if JSON not available locally
    console.log('Content JSON not loaded - using static content');
  });
