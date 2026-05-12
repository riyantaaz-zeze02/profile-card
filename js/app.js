document.addEventListener('DOMContentLoaded', function() {
    init();
});

function init() {
  readerHeader();
  readerBio();
  readerSkills();
  readerStats();
  readerLinks();
  readerFooter();
  readerCopyButton();
}

function readerHeader() {
  const nameEl     = document.getElementById('profileName');
  const roleEl     = document.getElementById('profileRole');
  const locationEl = document.getElementById('locationText');
  const avatarEl   = document.getElementById('avatarInitial');

  nameEl.textContent     = profileData.name;
  roleEl.textContent     = profileData.role;
  locationEl.textContent = profileData.location;
   
  const words = profileData.name.split(' ');
  const initial = words 
  .slice(0, 2)
  .map(function (word) {return word[0]})
  .join('')
  .toUpperCase();

  avatarEl.textContent = initial;

  document.title = "Profile - " + profileData.name;

};

function readerBio(){
    const bioEl = document.getElementById('profileBio');
    bioEl.textContent = profileData.bio;
};

function readerSkills(){
    const listEl = document.getElementById('skillsList');
    listEl.innerHTML = '';

    profileData.skills.forEach(function (skill, index) {
        const li = document.createElement("li");
        li.className = 'skill-item';
        li.style.animationDelay = (index * 0.1) + "s";

        const span = document.createElement('span');
        span.className = 'skill-tag';
        span.textContent = skill;

        li.appendChild(span);
        listEl.appendChild(li);
    });

};

function readerStats(){
    const projectsEl = document.getElementById('statProjects');
    const weeksEl    = document.getElementById('statWeeks');
    const targetEl   = document.getElementById('statGoal');

    countUp(projectsEl, 0, profileData.stats.projects, 800);
    countUp(weeksEl,    0, profileData.stats.weeksLearning, 800);
    countUp(targetEl,   2020, profileData.stats.targetYear, 1000); 
};

function countUp(el, start, end, duration) {
  let startTime  = null;
  const range    = end - start;

  function step(timestamp) {
    if (!startTime) startTime = timestamp;

    const progress = timestamp - startTime;        // waktu yang sudah berlalu (ms)
    const ratio    = Math.min(progress / duration, 1); // 0 sampai 1
    const current  = Math.floor(start + range * ratio); // angka saat ini

    el.textContent = current;

    if (ratio < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = end;
    }
  }

  requestAnimationFrame(step);
};

function readerLinks(){
    const listEl = document.getElementById('linksList');
    listEl.innerHTML = '';

    profileData.links.forEach(function(link, index) {
    const li = document.createElement('li');
    li.className = 'link-item';
    li.style.animationDelay = (index * 0.15) + "s";

        const a = document.createElement('a');
        a.href = link.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';

        const iconSpan = document.createElement("span");
    iconSpan.className   = "link-item__icon";
    iconSpan.textContent = link.icon;
    iconSpan.setAttribute("aria-hidden", "true"); // screen reader skip emoji

    const labelSpan = document.createElement("span");
    labelSpan.className   = "link-item__label";
    labelSpan.textContent = link.label;

    const arrowSpan = document.createElement("span");
    arrowSpan.className   = "link-item__arrow";
    arrowSpan.textContent = "→";
    arrowSpan.setAttribute("aria-hidden", "true");

    // Susun elemen dari dalam ke luar
    a.appendChild(iconSpan);
    a.appendChild(labelSpan);    a.appendChild(arrowSpan);
    li.appendChild(a);
    listEl.appendChild(li);
    });
};

function readerFooter(){
    const footerEl = document.getElementById("footerText");
  footerEl.textContent = profileData.email;

};

function readerCopyButton(){
    const btn = document.getElementById("btnCopy");

  btn.addEventListener("click", function () {
    // navigator.clipboard.writeText: Web API untuk salin ke clipboard
    // Mengembalikan Promise (async)
    navigator.clipboard.writeText(profileData.email)
      .then(function () {
        // BERHASIL: ubah tampilan tombol
        showCopiedState(btn);
      })
      .catch(function (err) {
        // GAGAL: fallback manual (untuk browser lama)
        fallbackCopy(profileData.email);
        showCopiedState(btn);
      });
  });
};

function showCopiedState(btn) {
  const iconEl  = btn.querySelector(".btn-copy__icon");
  const labelEl = btn.querySelector(".btn-copy__label");

  // Simpan teks asli dulu
  const originalIcon  = iconEl.textContent;
  const originalLabel = labelEl.textContent;

  // Ubah tampilan
  iconEl.textContent  = "✅";
  labelEl.textContent = "Tersalin!";
  btn.classList.add("copied");

  // Kembalikan setelah 2 detik
  setTimeout(function () {
    iconEl.textContent  = originalIcon;
    labelEl.textContent = originalLabel;
    btn.classList.remove("copied");
  }, 2000);
}

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;

  // Sembunyikan textarea dari tampilan
  textarea.style.position = "fixed";
  textarea.style.opacity  = "0";

  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();

  document.execCommand("copy"); // cara lama, tapi masih bisa diandalkan
  document.body.removeChild(textarea);
}
