(function () {
  "use strict";

  const D = window.MGA_DATA || {};
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };

  /* Supabase 클라이언트 (카드 클릭 수 추적) */
  const SUPA_URL = "https://ykpvptcromrgzfuyemzi.supabase.co";
  const SUPA_KEY =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlrcHZwdGNyb21yZ3pmdXllbXppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUyMDEyODAsImV4cCI6MjEwMDc3NzI4MH0.pwNtK3KbXmJoIP4qVhiJdOTkNV4dJar5JqVhqWR20bk";
  const supabase = window.supabase
    ? window.supabase.createClient(SUPA_URL, SUPA_KEY)
    : null;

  let clickCountsMap = {};
  function applyClickCounts() {
    $$(".member-card, .song-card, .album-card").forEach((card) => {
      const t = card.dataset.type,
        r = card.dataset.ref;
      if (!t || !r) return;
      const badge = card.querySelector(".card-views");
      if (badge)
        badge.textContent = "조회 " + (clickCountsMap[t + ":" + r] || 0);
    });
  }
  async function loadClickCounts() {
    if (!supabase) return;
    try {
      const { data } = await supabase
        .from("card_clicks")
        .select("card_type,card_ref,click_count");
      if (!data) return;
      clickCountsMap = {};
      data.forEach((row) => {
        clickCountsMap[row.card_type + ":" + row.card_ref] = row.click_count;
      });
      applyClickCounts();
    } catch (e) {}
  }
  function trackClick(type, ref) {
    if (!supabase) return;
    clickCountsMap[type + ":" + ref] =
      (clickCountsMap[type + ":" + ref] || 0) + 1;
    applyClickCounts();
    supabase
      .rpc("increment_card_click", { p_card_type: type, p_card_ref: ref })
      .catch(() => {});
  }

  /* 로딩 */
  function hideLoader() {
    const loader = $("#loader");
    if (!loader) return;
    window.addEventListener("load", () =>
      setTimeout(() => loader.classList.add("is-hidden"), 500),
    );
    setTimeout(() => loader.classList.add("is-hidden"), 2500);
  }

  /* 다크모드 */
  function initTheme() {
    const root = document.documentElement;
    const saved = localStorage.getItem("mga-theme");
    const theme =
      saved ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light");
    root.setAttribute("data-theme", theme);
    const toggle = $("#themeToggle");
    if (toggle)
      toggle.addEventListener("click", () => {
        const next =
          root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        localStorage.setItem("mga-theme", next);
      });
  }

  /* 스크롤: Progress / Nav / 활성링크 / BackTop */
  function initScroll() {
    const progress = $("#progress"),
      nav = $("#nav"),
      backTop = $("#backTop");
    const links = $$(".nav__links a");
    const sections = links
      .map((a) => $(a.getAttribute("href")))
      .filter(Boolean);
    let ticking = false;
    function onScroll() {
      const sc = window.scrollY || document.documentElement.scrollTop;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.width = (h > 0 ? (sc / h) * 100 : 0) + "%";
      if (nav) nav.classList.toggle("is-scrolled", sc > 30);
      if (backTop) backTop.classList.toggle("is-visible", sc > 600);
      const from = sc + 120;
      let idx = -1;
      sections.forEach((sec, i) => {
        if (sec && sec.offsetTop <= from) idx = i;
      });
      links.forEach((l, i) => l.classList.toggle("is-active", i === idx));
      ticking = false;
    }
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(onScroll);
          ticking = true;
        }
      },
      { passive: true },
    );
    onScroll();
    if (backTop)
      backTop.addEventListener("click", () =>
        window.scrollTo({ top: 0, behavior: "smooth" }),
      );
  }

  /* 모바일 메뉴 */
  function initNavToggle() {
    const toggle = $("#navToggle"),
      links = $("#navLinks");
    if (!toggle || !links) return;
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
    $$("a", links).forEach((a) =>
      a.addEventListener("click", () => {
        links.classList.remove("is-open");
        toggle.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }),
    );
  }

  /* 부드러운 스크롤 */
  function initSmoothScroll() {
    $$('a[href^="#"]').forEach((a) =>
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href");
        if (id === "#" || id.length < 2) return;
        const target = $(id);
        if (!target) return;
        e.preventDefault();
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - 90,
          behavior: "smooth",
        });
      }),
    );
  }

  /* 타이핑 */
  function initTypewriter() {
    const target = $("[data-typewriter]");
    if (!target) return;
    const text = target.textContent.trim();
    target.textContent = "";
    target.classList.add("is-typing");
    let i = 0;
    setTimeout(function tick() {
      if (i <= text.length) {
        target.textContent = text.slice(0, i);
        i++;
        setTimeout(tick, 70);
      } else setTimeout(() => target.classList.remove("is-typing"), 800);
    }, 900);
  }

  /* Reveal */
  let revealObserver;
  function initReveal() {
    const items = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((i) => i.classList.add("is-visible"));
      return;
    }
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            revealObserver.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    items.forEach((i) => revealObserver.observe(i));
  }
  function observeReveals(scope) {
    if (!revealObserver) return;
    $$(".reveal:not(.is-visible)", scope).forEach((i) =>
      revealObserver.observe(i),
    );
  }

  /* 렌더링 */
  function renderBand() {
    const b = D.BAND_INFO;
    if (!b) return;
    $("#bandName").textContent = b.name;
    $("#bandNameJp").textContent = b.nameJp;
    $("#bandIntro").textContent = b.intro;
    $("#bandDesc").textContent = b.description;
    const rows = [
      ["결성", b.formedYear],
      ["활동", b.activePeriod],
      ["장르", b.genre],
      ["소속사", b.label],
    ];
    const grid = $("#bandGrid");
    rows.forEach(([k, v]) => {
      grid.appendChild(el("dt", null, k));
      grid.appendChild(el("dd", null, v));
    });
  }

  function renderMembers() {
    const wrap = $("#memberCards");
    if (!wrap || !D.MEMBERS) return;
    D.MEMBERS.forEach((m) => {
      const card = el(
        "article",
        "member-card reveal",
        `
        <div class="member-card__photo"><img src="${m.photo}" alt="${m.name}" loading="lazy" /></div>
        <div class="member-card__body">
          <h3 class="member-card__name">${m.name}</h3>
          <p class="member-card__name-ro">${m.nameRo}</p>
          <span class="member-card__role">${m.position}</span>
          <p class="member-card__intro">${m.intro}</p>
          <p class="member-card__hint">자세히 →</p>
          <span class="card-views">조회 0</span>
        </div>`,
      );
      card.setAttribute("data-reveal", "fade-up");
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.dataset.type = "member";
      card.dataset.ref = m.id;
      const open = () => {
        trackClick("member", m.id);
        openMemberModal(m);
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
      wrap.appendChild(card);
    });
    observeReveals(wrap);
  }

  function collectSongTags() {
    const set = new Set();
    (D.SONGS || []).forEach((s) => (s.tags || []).forEach((t) => set.add(t)));
    return Array.from(set);
  }

  let songState = { query: "", tag: "all" };

  function renderSongs() {
    const wrap = $("#songCards");
    if (!wrap || !D.SONGS) return;
    wrap.innerHTML = "";
    const q = songState.query.trim().toLowerCase();
    const list = D.SONGS.filter((s) => {
      const matchTag =
        songState.tag === "all" || (s.tags || []).includes(songState.tag);
      const matchQ =
        !q ||
        s.title.toLowerCase().includes(q) ||
        (s.titleRo || "").toLowerCase().includes(q) ||
        (s.mood || "").toLowerCase().includes(q) ||
        String(s.year).includes(q) ||
        (s.tags || []).some((t) => t.toLowerCase().includes(q));
      return matchTag && matchQ;
    });
    $("#songEmpty").hidden = list.length !== 0;
    list.forEach((s) => {
      const card = el(
        "article",
        "song-card reveal",
        `
        <div class="song-card__cover"><img src="${s.cover}" alt="${s.title}" loading="lazy" /><span class="song-card__year">${s.year}</span></div>
        <div class="song-card__body">
          <h3 class="song-card__title">${s.title}</h3>
          <p class="song-card__title-ro">${s.titleRo || ""}</p>
          <p class="song-card__intro">${s.intro}</p>
          <div class="song-card__tags">${(s.tags || []).map((t) => `<span class="song-card__tag">#${t}</span>`).join("")}</div>
          <span class="card-views">조회 0</span>
        </div>`,
      );
      card.setAttribute("data-reveal", "zoom");
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.dataset.type = "song";
      card.dataset.ref = s.id;
      const open = () => {
        trackClick("song", s.id);
        openSongModal(s);
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
      wrap.appendChild(card);
    });
    observeReveals(wrap);
    applyClickCounts();
  }

  function initSongControls() {
    const search = $("#songSearch"),
      filters = $("#songFilters");
    if (!search || !filters) return;
    const all = el("button", "chip is-active", "전체");
    all.type = "button";
    all.dataset.tag = "all";
    filters.appendChild(all);
    collectSongTags().forEach((t) => {
      const c = el("button", "chip", "#" + t);
      c.type = "button";
      c.dataset.tag = t;
      filters.appendChild(c);
    });
    filters.addEventListener("click", (e) => {
      const c = e.target.closest(".chip");
      if (!c) return;
      $$(".chip", filters).forEach((x) => x.classList.remove("is-active"));
      c.classList.add("is-active");
      songState.tag = c.dataset.tag;
      renderSongs();
    });
    let debounce;
    search.addEventListener("input", (e) => {
      clearTimeout(debounce);
      debounce = setTimeout(() => {
        songState.query = e.target.value;
        renderSongs();
      }, 160);
    });
  }

  function renderTimeline() {
    const wrap = $("#timelineList");
    if (!wrap || !D.TIMELINE) return;
    D.TIMELINE.forEach((t) => {
      const item = el("li", "timeline__item reveal");
      item.setAttribute("data-reveal", "fade-up");
      item.innerHTML = `<span class="timeline__dot">${t.icon || "•"}</span><p class="timeline__year">${t.year}</p><h3 class="timeline__title">${t.title}</h3><p class="timeline__desc">${t.desc}</p>`;
      wrap.appendChild(item);
    });
    observeReveals(wrap);
  }

  function renderAwards() {
    const wrap = $("#awardCards");
    if (!wrap || !D.AWARDS) return;
    D.AWARDS.forEach((a, i) => {
      const card = el(
        "article",
        "award-card reveal",
        `<p class="award-card__year">${a.year}</p><h3 class="award-card__ceremony">${a.ceremony}</h3><p class="award-card__title">${a.title}</p>`,
      );
      card.setAttribute(
        "data-reveal",
        i % 2 === 0 ? "fade-left" : "fade-right",
      );
      wrap.appendChild(card);
    });
    observeReveals(wrap);
  }

  function renderDiscography() {
    const track = $("#albumTrack");
    if (!track || !D.DISCOGRAPHY) return;
    D.DISCOGRAPHY.forEach((a) => {
      const card = el(
        "article",
        "album-card reveal",
        `
        <div class="album-card__cover"><img src="${a.cover}" alt="${a.title}" loading="lazy" /></div>
        <div class="album-card__body"><p class="album-card__type">${a.type}</p><h3 class="album-card__title">${a.title}</h3><p class="album-card__date">${a.releaseDate}</p><span class="card-views">조회 0</span></div>`,
      );
      card.setAttribute("data-reveal", "zoom");
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.dataset.type = "album";
      card.dataset.ref = a.id;
      const open = () => {
        trackClick("album", a.id);
        openAlbumModal(a);
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
      track.appendChild(card);
    });
    const prev = $(".slider__btn--prev"),
      next = $(".slider__btn--next");
    if (prev && next) {
      const step = () => Math.max(track.clientWidth * 0.6, 240);
      prev.addEventListener("click", () =>
        track.scrollBy({ left: -step(), behavior: "smooth" }),
      );
      next.addEventListener("click", () =>
        track.scrollBy({ left: step(), behavior: "smooth" }),
      );
    }
    observeReveals(track);
  }

  function renderGallery() {
    const wrap = $("#galleryGrid"),
      filters = $("#galleryFilters");
    if (!wrap || !D.GALLERY) return;
    const cats = [
      "전체",
      ...Array.from(new Set(D.GALLERY.map((g) => g.category))),
    ];
    cats.forEach((c, i) => {
      const chip = el("button", "chip" + (i === 0 ? " is-active" : ""), c);
      chip.type = "button";
      chip.dataset.cat = c;
      filters.appendChild(chip);
    });
    filters.addEventListener("click", (e) => {
      const c = e.target.closest(".chip");
      if (!c) return;
      $$(".chip", filters).forEach((x) => x.classList.remove("is-active"));
      c.classList.add("is-active");
      drawGallery(c.dataset.cat);
    });
    drawGallery("전체");
  }

  function drawGallery(cat) {
    const wrap = $("#galleryGrid");
    wrap.innerHTML = "";
    D.GALLERY.filter((g) => cat === "전체" || g.category === cat).forEach(
      (g) => {
        const item = el("figure", "gallery-item reveal");
        item.setAttribute("data-reveal", "zoom");
        item.innerHTML = `<img src="${g.src}" alt="${g.alt}" loading="lazy" /><figcaption class="gallery-item__overlay"><span class="gallery-item__cat">${g.category}</span></figcaption>`;
        const img = $("img", item);
        const reveal = () => img.classList.add("is-loaded");
        if (img.complete) reveal();
        img.addEventListener("load", reveal);
        img.addEventListener("error", reveal);
        wrap.appendChild(item);
      },
    );
    observeReveals(wrap);
  }

  function renderAppeals() {
    const wrap = $("#appealCards");
    if (!wrap || !D.APPEALS) return;
    D.APPEALS.forEach((a, i) => {
      const card = el(
        "article",
        "appeal-card reveal",
        `<span class="appeal-card__icon">${a.icon}</span><h3 class="appeal-card__title">${a.title}</h3><p class="appeal-card__desc">${a.desc}</p>`,
      );
      card.setAttribute("data-reveal", "fade-up");
      card.style.transitionDelay = (i % 3) * 0.08 + "s";
      wrap.appendChild(card);
    });
    observeReveals(wrap);
  }

  const ICONS = {
    youtube:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>',
    spotify:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm5.5 17.3a.75.75 0 0 1-1 .25c-2.8-1.7-6.3-2.1-10.4-1.1a.75.75 0 1 1-.3-1.5c4.5-1 8.4-.6 11.5 1.3.35.2.5.7.2 1.05zm1.5-3.3a.94.94 0 0 1-1.3.3c-3.2-2-8-2.5-11.7-1.4a.94.94 0 1 1-.5-1.8c4.3-1.3 9.6-.7 13.3 1.6.4.3.55.9.2 1.3zm.1-3.4C15.4 8.3 8.9 8.1 5.3 9.2a1.13 1.13 0 1 1-.6-2.2c4.1-1.2 11.3-1 15.7 1.6a1.13 1.13 0 1 1-1.2 1.9z"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/></svg>',
    twitter:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.2 2H21l-6.6 7.5L22 22h-6.8l-4.7-6.2L4.9 22H2l7-8L2 2h6.9l4.3 5.7L18.2 2zm-1.2 18h1.5L7.1 3.5H5.5L17 20z"/></svg>',
    tiktok:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.8a4.3 4.3 0 0 1-1-2.8h-3.4v13.6a2.5 2.5 0 1 1-2.5-2.5c.26 0 .52.04.76.12V10.7a6 6 0 1 0 5.2 5.94V8.9a7.6 7.6 0 0 0 4.5 1.5V7a4.4 4.4 0 0 1-3.6-1.2z"/></svg>',
    globe:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"/></svg>',
  };

  function renderFooter() {
    const wrap = $("#footerSocials");
    if (!wrap || !D.SOCIALS) return;
    D.SOCIALS.forEach((s) => {
      const a = el(
        "a",
        "social-link",
        (ICONS[s.icon] || "") + `<span>${s.name}</span>`,
      );
      a.href = s.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      wrap.appendChild(a);
    });
    const year = $("#year");
    if (year) year.textContent = new Date().getFullYear();
  }

  /* 모달 */
  const modal = $("#modal"),
    modalBody = $("#modalBody");
  let lastFocus = null;
  function openModal(html) {
    if (!modal) return;
    lastFocus = document.activeElement;
    modalBody.innerHTML = html;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const closeBtn = $(".modal__close", modal);
    if (closeBtn) closeBtn.focus();
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  function initModal() {
    if (!modal) return;
    $$("[data-close]", modal).forEach((b) =>
      b.addEventListener("click", closeModal),
    );
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open"))
        closeModal();
    });
  }

  function openMemberModal(m) {
    openModal(`<div class="modal__media"><img src="${m.photo}" alt="${m.name}" /></div><div class="modal__content">
      <p class="modal__eyebrow">Member</p><h2 class="modal__title">${m.name}</h2><p class="modal__subtitle">${m.nameRo} · ${m.position}</p>
      <p class="modal__intro">${m.intro}</p>
      <dl class="modal__list">
        <div class="modal__row"><dt>생년월일</dt><dd>${m.birthdate}</dd></div>
        <div class="modal__row"><dt>악기</dt><dd>${m.instrument}</dd></div>
        <div class="modal__row"><dt>특징</dt><dd>${m.features}</dd></div>
        <div class="modal__row"><dt>활동</dt><dd>${m.activities}</dd></div>
      </dl></div>`);
  }
  function openSongModal(s) {
    openModal(`<div class="modal__media"><img src="${s.cover}" alt="${s.title}" /></div><div class="modal__content">
      <p class="modal__eyebrow">${s.year}</p><h2 class="modal__title">${s.title}</h2><p class="modal__subtitle">${s.titleRo || ""}</p>
      <p class="modal__intro">${s.intro}</p><p class="modal__text">${s.description}</p>
      <dl class="modal__list"><div class="modal__row"><dt>분위기</dt><dd>${s.mood}</dd></div><div class="modal__row"><dt>추천</dt><dd>${s.situation}</dd></div></dl>
      <div class="modal__links">
        <a class="modal__link modal__link--yt" href="${s.youtube}" target="_blank" rel="noopener noreferrer">YouTube</a>
        <a class="modal__link modal__link--sp" href="${s.spotify}" target="_blank" rel="noopener noreferrer">Spotify</a>
      </div></div>`);
  }
  function openAlbumModal(a) {
    openModal(`<div class="modal__media"><img src="${a.cover}" alt="${a.title}" /></div><div class="modal__content">
      <p class="modal__eyebrow">${a.type} · ${a.releaseDate}</p><h2 class="modal__title">${a.title}</h2>
      <dl class="modal__list"><div class="modal__row"><dt>발매</dt><dd>${a.releaseDate}</dd></div><div class="modal__row"><dt>대표곡</dt><dd>${a.track}</dd></div><div class="modal__row"><dt>소개</dt><dd>${a.desc}</dd></div></dl></div>`);
  }

  /* 방명록 */
  function escapeHtml(str) {
    return String(str).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  }
  function formatTime(iso) {
    const d = new Date(iso),
      now = new Date(),
      diff = (now - d) / 1000;
    if (diff < 60) return "방금 전";
    if (diff < 3600) return Math.floor(diff / 60) + "분 전";
    if (diff < 86400) return Math.floor(diff / 3600) + "시간 전";
    if (diff < 604800) return Math.floor(diff / 86400) + "일 전";
    return d.toLocaleDateString("ko-KR");
  }
  async function loadGuestbook() {
    const wrap = $("#guestbookList"),
      empty = $("#gbEmpty");
    if (!wrap) return;
    if (!supabase) {
      empty.hidden = false;
      empty.textContent = "DB 연결이 필요합니다.";
      return;
    }
    try {
      const { data, error } = await supabase
        .from("guestbook")
        .select("id,name,message,created_at")
        .order("created_at", { ascending: false })
        .limit(50);
      if (error) throw error;
      wrap.innerHTML = "";
      if (!data || data.length === 0) {
        empty.hidden = false;
        empty.textContent = "아직 글이 없습니다. 첫 글을 남겨보세요!";
        return;
      }
      empty.hidden = true;
      data.forEach((g) => {
        const item = el(
          "article",
          "guestbook__item",
          `
          <div class="guestbook__item-head">
            <span class="guestbook__item-name">${escapeHtml(g.name)}</span>
            <div class="guestbook__item-meta">
              <span class="guestbook__item-time">${formatTime(g.created_at)}</span>
              <button class="guestbook__item-del" data-id="${g.id}" aria-label="삭제">삭제</button>
            </div>
          </div>
          <p class="guestbook__item-msg">${escapeHtml(g.message)}</p>`,
        );
        wrap.appendChild(item);
      });
    } catch (e) {
      empty.hidden = false;
      empty.textContent = "불러오기에 실패했습니다.";
    }
  }
  async function deleteGuestbookEntry(id) {
    const pwd = window.prompt("삭제하려면 비밀번호를 입력하세요");
    if (!pwd) return;
    try {
      const { data, error } = await supabase.rpc("delete_guestbook", {
        p_id: id,
        p_password: pwd,
      });
      if (error) throw error;
      if (data === true) {
        await loadGuestbook();
      } else {
        alert("비밀번호가 일치하지 않거나 삭제할 수 없는 글입니다.");
      }
    } catch (e) {
      alert("삭제 실패: " + (e.message || "오류"));
    }
  }
  function initGuestbook() {
    const form = $("#guestbookForm"),
      list = $("#guestbookList");
    if (!form) return;
    if (list) {
      list.addEventListener("click", (e) => {
        const btn = e.target.closest(".guestbook__item-del");
        if (btn) deleteGuestbookEntry(Number(btn.dataset.id));
      });
    }
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = $("#gbName").value.trim();
      const message = $("#gbMessage").value.trim();
      const password = $("#gbPassword").value.trim();
      if (!name || !message || !password || !supabase) return;
      const btn = form.querySelector("button[type=submit]");
      if (btn) {
        btn.disabled = true;
        btn.textContent = "작성 중...";
      }
      try {
        const { error } = await supabase.rpc("post_guestbook", {
          p_name: name,
          p_message: message,
          p_password: password,
        });
        if (error) throw error;
        form.reset();
        await loadGuestbook();
      } catch (err) {
        alert("작성 실패: " + (err.message || "오류"));
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.textContent = "남기기";
        }
      }
    });
  }

  /* 초기화 */
  function init() {
    initTheme();
    hideLoader();
    initScroll();
    initNavToggle();
    initSmoothScroll();
    initTypewriter();
    initReveal();
    initModal();
    renderBand();
    renderMembers();
    initSongControls();
    renderSongs();
    renderTimeline();
    renderAwards();
    renderDiscography();
    renderGallery();
    renderAppeals();
    renderFooter();
    loadClickCounts();
    initGuestbook();
    loadGuestbook();
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();
})();
