/* ==============================================
   PLACES DATA
   ============================================== */
const PLACES = [
  {
    name: "Cathedral Cove",
    region: "Coromandel",
    img: "https://upload.wikimedia.org/wikipedia/commons/0/0b/Cathedral_Cove_06.jpg",
    credit: "Krzysztof Golik",
    license: "CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Cathedral_Cove_06.jpg"
  },
  {
    name: "Kura T\u0101whiti / Castle Hill",
    region: "Canterbury",
    img: "https://upload.wikimedia.org/wikipedia/commons/e/eb/Castle_Hill_New_Zealand.jpg",
    credit: "James Shook",
    license: "CC BY 2.5",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Castle_Hill_New_Zealand.jpg"
  },
  {
    name: "Craigieburn Forest Park",
    region: "Canterbury",
    img: "https://upload.wikimedia.org/wikipedia/commons/e/ea/Cass_Saddle%2C_Craigieburn_Forest_Park%2C_New_Zealand.jpg",
    credit: "Michal Klajban",
    license: "CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Cass_Saddle,_Craigieburn_Forest_Park,_New_Zealand.jpg"
  },
  {
    name: "Tunnel Beach",
    region: "Dunedin",
    img: "https://upload.wikimedia.org/wikipedia/commons/7/7d/Cliffs_around_Tunnel_Beach.jpg",
    credit: "Pseudopanax",
    license: "Public Domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Cliffs_around_Tunnel_Beach.jpg"
  },
  {
    name: "Remutaka Ranges",
    region: "Wellington",
    img: "https://upload.wikimedia.org/wikipedia/commons/9/92/Remutaka_Range_01.jpg",
    credit: "Krzysztof Golik",
    license: "CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Remutaka_Range_01.jpg"
  },
  {
    name: "Banks Peninsula",
    region: "Canterbury",
    img: "https://upload.wikimedia.org/wikipedia/commons/1/11/View_of_Akaroa_from_Stony_Bay_Peak%2C_Banks_Peninsula%2C_Canterbury%2C_New_Zealand_04.jpg",
    credit: "Michal Klajban",
    license: "CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:View_of_Akaroa_from_Stony_Bay_Peak,_Banks_Peninsula,_Canterbury,_New_Zealand_04.jpg"
  },
  {
    name: "Molesworth Station",
    region: "Marlborough",
    img: "https://upload.wikimedia.org/wikipedia/commons/d/d7/Molesworth_station_at_-42.097089%2C_173.231521_041A5707_D.jpg",
    credit: "Dirk Pons",
    license: "CC BY 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Molesworth_station_at_-42.097089,_173.231521_041A5707_D.jpg"
  }
];

/* ==============================================
   SUBMISSION TEMPLATE
   ============================================== */
const SUBMISSION_TEMPLATE = `SUBMISSION ON THE CONSERVATION AMENDMENT BILL

To the Environment Select Committee,

I oppose the overall intent of this bill in its current form. While I understand the desire to modernise administrative processes, this bill fundamentally shifts the core purpose of public conservation land away from preservation and towards commercial development. It also centralises decision-making power, stripping away vital local oversight.

[PERSONALISE THIS SECTION: Briefly describe your personal connection to New Zealand's conservation land — places you walk, tramp, swim, or spend time in nature, and why they matter to you.]

Because of this, I wish to make the following comments on specific clauses:


CLAUSE: DOC CORE FUNCTIONS

I oppose the clause adding economic development to the Department's core functions.

Requiring DOC to "enable use and development to the greatest extent practicable" directly conflicts with the fundamental principle that the Department's primary role must be conservation, not commercial exploitation. Our public lands should be protected for their intrinsic value — not treated as economic opportunities.


CLAUSE: LAND PROTECTIONS AND THRESHOLDS

I oppose the clause that leaves 60% of the public conservation estate eligible for land swaps and disposals, and I oppose the centralisation of this decision-making power.

Restricting absolute protection to only 40% of our conservation estate leaves far too much vulnerable. More importantly, taking this power away from regional bodies removes the critical local understanding of how important specific areas are to the people who live there. A centralised authority in Wellington is too far removed and risks misinterpreting the true conservation value of local land.


CLAUSE: VISITOR AMENITIES AREAS (VAAs)

I support the parts of this clause that allow for basic public utilities (public toilets, visitor centres, parking areas). However, I oppose the parts that allow for commercial businesses such as accommodation, restaurants, and cafes inside conservation areas, and I strongly oppose the legal override mechanism.

People access our conservation areas to experience nature — not commercial hubs. Allowing VAA rules to override wider conservation protections is deeply concerning, especially when paired with centralised ministerial power.


CLAUSE: REMOVAL OF COMPETITIVE TENDERING MANDATE

I oppose the clause that removes the legal requirement for the Minister to run competitive public tender processes.

Eliminating mandatory competitive tendering removes vital transparent checks and balances, opening the door to potential bias in awarding commercial access to conservation land. Public tendering must remain a legal requirement to keep the process fair.


CLAUSE: TREATY SETTLEMENT TRANSITION TIMELINE

I oppose the proposed 2-year window for the Crown to renegotiate Treaty settlement arrangements.

A 2-year timeframe is dangerously short for the care and precision required to ensure complex Treaty settlement redress structures are not undermined during this transition.


RECOMMENDATIONS

1. Keep Conservation as the Sole Priority: Reject the inclusion of economic enablement as a core function of the Department of Conservation.

2. Protect the Majority of the Estate: Reject the framework that leaves 60% of the conservation estate open to potential disposal under centralised authority.

3. Keep Commercial Businesses Out of Parks: Retain provisions for necessary public utilities within VAAs, but explicitly remove permissions for commercial businesses such as hotels, cafes, and restaurants.

4. Trust Regional Voice and Oversight: Retain decentralised decision-making power within regional conservation boards for concessions, tendering, and local policy statements.

5. Extend Treaty Timelines: Reject the 2-year negotiation window to ensure a fair, robust, and durable outcome.


[YOUR FULL NAME]
[YOUR ADDRESS]
[YOUR EMAIL]`;

/* ==============================================
   MP EMAIL TEMPLATE
   ============================================== */
const MP_TEMPLATE = `Subject: I would like to know your position on the Conservation Amendment Bill

Kia ora [MP NAME],

My name is [YOUR NAME], and I am a resident of [YOUR SUBURB/CITY]. I am writing to you today as my local MP because I am deeply concerned about the Conservation Amendment Bill currently before Parliament.

[PERSONALISE THIS SECTION: Share a brief personal connection — a place you visit, a tramp you've done, or why conservation land matters to you and your community. This is the most important part of the letter.]

Because of this, I am strongly opposed to the following changes this bill proposes:

  • Commercialising DOC's core functions: Forcing DOC to enable economic development "to the greatest extent practicable" completely conflicts with their primary job of conservation.

  • Leaving 60% of our estate vulnerable: Restricting absolute protection to only 40% of public land leaves far too much of our backyard open to land swaps and sales.

  • Taking away our regional voice: Moving the approval power for concessions and land changes to a centralised Wellington authority removes the critical local understanding of how important these spaces are to our community.

  • Hotels and cafes in national parks: Allowing commercial accommodation and restaurants inside conservation areas spoils the wilderness experience and strips vital business from local gateway towns.

I have prepared a formal submission to the Select Committee. But as my representative in Wellington, I want to know where you stand.

Could you please share:
  1. Your personal position on these specific clauses
  2. What actions you and your party are taking regarding the centralisation and commercialisation of our conservation estate

I look forward to hearing from you.

Ngā mihi nui,

[YOUR FULL NAME]
[YOUR ADDRESS]
[YOUR PHONE / EMAIL]`;

/* ==============================================
   INITIALISATION
   ============================================== */
let currentSlide = 0;
let autoAdvanceTimer = null;

document.addEventListener('DOMContentLoaded', () => {
  initCarousel();
  initAccordions();
  initTemplates();
  initStickyNav();
  initScrollReveal();
  initCopyLink();
});

/* ==============================================
   PLACES CAROUSEL
   ============================================== */
function initCarousel() {
  const track = document.getElementById('carouselTrack');
  const dotsContainer = document.getElementById('carouselDots');
  if (!track) return;

  PLACES.forEach((place, i) => {
    const slide = document.createElement('div');
    slide.className = 'carousel-slide' + (i === 0 ? ' is-active' : '');
    slide.setAttribute('role', 'listitem');
    slide.setAttribute('aria-label', `${place.name}, ${place.region}`);
    slide.id = `slide-${i}`;
    slide.innerHTML = `
      <img class="slide-img" src="${escapeHtml(place.img)}" alt="${escapeHtml(place.name)}, ${escapeHtml(place.region)}" loading="${i === 0 ? 'eager' : 'lazy'}">
      <div class="slide-overlay" aria-hidden="true"></div>
      <div class="slide-info" aria-hidden="true">
        <div class="slide-region">${escapeHtml(place.region)}</div>
        <div class="slide-name">${escapeHtml(place.name)}</div>
      </div>
      <a href="${escapeHtml(place.creditUrl)}" target="_blank" rel="noopener noreferrer" class="slide-credit" aria-label="Photo credit: ${escapeHtml(place.credit)}, ${escapeHtml(place.license)}">
        \u00a9 ${escapeHtml(place.credit)} \u00b7 ${escapeHtml(place.license)}
      </a>
    `;
    track.appendChild(slide);

    if (dotsContainer) {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Go to ${place.name}`);
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }
  });

  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft')  { e.preventDefault(); goToSlide(currentSlide - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); goToSlide(currentSlide + 1); }
  });

  const slideObserver = new IntersectionObserver(
    entries => entries.forEach(entry => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
        const idx = parseInt(entry.target.id.replace('slide-', ''), 10);
        if (!isNaN(idx)) updateActiveState(idx);
      }
    }),
    { root: track, threshold: 0.5 }
  );
  track.querySelectorAll('.carousel-slide').forEach(s => slideObserver.observe(s));

  startAutoplay();
  track.addEventListener('mouseenter', stopAutoplay);
  track.addEventListener('mouseleave', startAutoplay);
  track.addEventListener('touchstart', stopAutoplay, { passive: true });
  initDragScroll(track);
}

function goToSlide(idx) {
  const total = PLACES.length;
  idx = ((idx % total) + total) % total;
  const track = document.getElementById('carouselTrack');
  const slide = document.getElementById(`slide-${idx}`);
  if (track && slide) {
    const trackRect  = track.getBoundingClientRect();
    const slideRect  = slide.getBoundingClientRect();
    const scrollLeft = track.scrollLeft + slideRect.left - trackRect.left
                       - (trackRect.width - slideRect.width) / 2;
    track.scrollTo({ left: scrollLeft, behavior: 'smooth' });
  }
  updateActiveState(idx);
}

function updateActiveState(idx) {
  currentSlide = idx;
  document.querySelectorAll('.carousel-slide').forEach((s, i) => s.classList.toggle('is-active', i === idx));
  document.querySelectorAll('.carousel-dot').forEach((d, i) => d.classList.toggle('active', i === idx));
}

function startAutoplay() {
  stopAutoplay();
  autoAdvanceTimer = setInterval(() => goToSlide(currentSlide + 1), 5000);
}

function stopAutoplay() {
  if (autoAdvanceTimer) { clearInterval(autoAdvanceTimer); autoAdvanceTimer = null; }
}

function initDragScroll(el) {
  let startX = 0, startScrollLeft = 0, isDragging = false;
  el.addEventListener('mousedown', e => {
    isDragging = true;
    startX = e.pageX - el.offsetLeft;
    startScrollLeft = el.scrollLeft;
    el.style.scrollBehavior = 'auto';
  });
  el.addEventListener('mousemove', e => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    el.scrollLeft = startScrollLeft - (x - startX);
  });
  const stopDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    el.style.scrollBehavior = '';
    const slides = [...el.querySelectorAll('.carousel-slide')];
    const center = el.getBoundingClientRect().left + el.offsetWidth / 2;
    const closest = slides.reduce((prev, curr) => {
      const pd = Math.abs(prev.getBoundingClientRect().left + prev.offsetWidth / 2 - center);
      const cd = Math.abs(curr.getBoundingClientRect().left + curr.offsetWidth / 2 - center);
      return cd < pd ? curr : prev;
    });
    const idx = parseInt(closest.id.replace('slide-', ''), 10);
    if (!isNaN(idx)) goToSlide(idx);
  };
  el.addEventListener('mouseup', stopDrag);
  el.addEventListener('mouseleave', stopDrag);
}

function escapeHtml(str) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
  return str.replace(/[&<>"']/g, m => map[m]);
}

/* ==============================================
   ACCORDIONS
   ============================================== */
function initAccordions() {
  document.querySelectorAll('.accordion-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      const accordion  = trigger.closest('.accordion');

      // Close all siblings in the same accordion
      accordion.querySelectorAll('.accordion-trigger').forEach(t => {
        t.setAttribute('aria-expanded', 'false');
        const body = document.getElementById(t.getAttribute('aria-controls'));
        if (body) body.classList.remove('open');
      });

      // Open the clicked one (unless it was already open)
      if (!isExpanded) {
        trigger.setAttribute('aria-expanded', 'true');
        const body = document.getElementById(trigger.getAttribute('aria-controls'));
        if (body) body.classList.add('open');
      }
    });
  });
}

/* ==============================================
   TEMPLATES
   ============================================== */
function initTemplates() {
  const submissionEl = document.getElementById('submissionText');
  const mpEl         = document.getElementById('mpText');
  if (submissionEl) submissionEl.textContent = SUBMISSION_TEMPLATE;
  if (mpEl)         mpEl.textContent         = MP_TEMPLATE;

  // Toggle show / hide
  document.querySelectorAll('.template-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId   = btn.getAttribute('data-target');
      const box        = document.getElementById(targetId);
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';

      btn.setAttribute('aria-expanded', String(!isExpanded));
      if (box) box.hidden = isExpanded;
    });
  });

  // Copy buttons
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const sourceId = btn.getAttribute('data-copy');
      const sourceEl = document.getElementById(sourceId);
      if (!sourceEl) return;

      const text = sourceEl.textContent;

      const succeed = () => {
        const original = btn.textContent;
        btn.textContent = '✓ Copied!';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = original;
          btn.classList.remove('copied');
        }, 2800);
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(succeed).catch(() => fallbackCopy(text, succeed));
      } else {
        fallbackCopy(text, succeed);
      }
    });
  });
}

function fallbackCopy(text, callback) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none;';
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  try {
    document.execCommand('copy');
    callback();
  } catch (_) {
    // Silent fail — browser too restricted
  }
  document.body.removeChild(ta);
}

/* ==============================================
   STICKY NAV
   ============================================== */
function initStickyNav() {
  const nav  = document.getElementById('stickyNav');
  const hero = document.getElementById('hero');
  if (!nav || !hero) return;

  const observer = new IntersectionObserver(
    ([entry]) => nav.classList.toggle('visible', !entry.isIntersecting),
    { threshold: 0, rootMargin: '-80% 0px 0px 0px' }
  );
  observer.observe(hero);
}

/* ==============================================
   SCROLL REVEAL
   ============================================== */
function initScrollReveal() {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ==============================================
   COPY PAGE LINK
   ============================================== */
function initCopyLink() {
  const btn = document.getElementById('copyLinkBtn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const url = window.location.href;

    const succeed = () => {
      btn.textContent = '✓ Link copied!';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg> Copy link`;
        btn.classList.remove('copied');
      }, 2800);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(succeed).catch(() => fallbackCopy(url, succeed));
    } else {
      fallbackCopy(url, succeed);
    }
  });
}
