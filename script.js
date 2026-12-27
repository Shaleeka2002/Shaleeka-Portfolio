/* Shaleeka portfolio interactions — plain JavaScript, no React required. */

const projects = [
  // Add Behance project links in behanceUrl and edit productType to customize each card.
  {
    category: "Mobile app · Villa management",
    title: "Saama Villas",
    description: "Centralizes bookings, guest details, and villa operations in one clear mobile flow.",
    image: "./assets/saama.png",
    imageClass: "project-image--saama",
    productType: "App",
    behanceUrl: "",
    figmaUrls: [
      "https://www.figma.com/design/u6G4GMaTWwa2bC1Y16sOX8/saama-villas-app?node-id=205-8212&p=f&t=Sobb54FDOWhBVFKJ-0",
      "https://www.figma.com/design/u6G4GMaTWwa2bC1Y16sOX8/saama-villas-app?node-id=205-6855&p=f&t=Sobb54FDOWhBVFKJ-0"
    ]
  },
  {
    category: "E-commerce website",
    title: "Fashion Store",
    description: "A focused shopping journey that helps customers discover and compare women’s fashion.",
    image: "./assets/fashion.png",
    imageClass: "project-image--fashion",
    productType: "Web",
    behanceUrl: "",
    figmaUrls: []
  },
  {
    category: "Mobile app · Food ordering",
    title: "SandWish",
    description: "A customizable ordering flow designed to make choosing and checking out feel effortless.",
    image: "./assets/sandwish.png",
    imageClass: "project-image--sandwich",
    productType: "App",
    behanceUrl: "",
    figmaUrls: [
      "https://www.figma.com/proto/i6xiRScSYhgbErF9YAREUf/Sandwish?node-id=16-190&t=kCfMhzkMwA0vN4Vk-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=77%3A108"
    ]
  },
  {
    category: "E-commerce mobile app",
    title: "Giftme Flowers",
    description: "A mobile gifting concept with a quick, personal flower-selection and checkout journey.",
    image: "./assets/gift.png",
    imageClass: "project-image--flowers",
    productType: "App",
    behanceUrl: "",
    figmaUrls: []
  }
];

const projectsPerPage = 4;
let currentProjectPage = 0;

function renderProductIcon(project) {
  return project.productType === "Web"
    ? '<svg class="product-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="4" width="18" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
    : '<svg class="product-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="6.5" y="2.5" width="11" height="19" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 5h4M11 18.5h2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
}

function renderProductType(project) {
  return `<span class="project-type">${renderProductIcon(project)}<span>${project.productType}</span></span>`;
}

function renderFigmaLinks(project) {
  return project.figmaUrls.map((figmaUrl, index) => {
    let url;
    try {
      url = new URL(figmaUrl);
    } catch (error) {
      console.error(`Invalid Figma URL for ${project.title}:`, error);
      return "";
    }

    if (
      url.protocol !== "https:" ||
      (url.hostname !== "figma.com" && !url.hostname.endsWith(".figma.com"))
    ) {
      console.error(`Figma URL for ${project.title} must use HTTPS and a figma.com domain.`);
      return "";
    }

    const href = url.href.replace(/&/g, "&amp;");
    const label = `${project.productType}${project.figmaUrls.length > 1 ? ` ${index + 1}` : ""}`;
    return `<a class="prototype-link" href="${href}" target="_blank" rel="noopener noreferrer" aria-label="View ${project.title} ${label} prototype in Figma (opens in a new tab)">${renderProductIcon(project)}<span>${label}</span></a>`;
  }).join("");
}

function renderBehanceLink(project) {
  if (!project.behanceUrl) return "";

  let url;
  try {
    url = new URL(project.behanceUrl);
  } catch (error) {
    console.error(`Invalid Behance URL for ${project.title}:`, error);
    return "";
  }

  if (
    url.protocol !== "https:" ||
    (url.hostname !== "behance.net" && !url.hostname.endsWith(".behance.net"))
  ) {
    console.error(`Behance URL for ${project.title} must use HTTPS and a behance.net domain.`);
    return "";
  }

  const href = url.href.replace(/&/g, "&amp;");
  return `<a class="project-behance-link" href="${href}" target="_blank" rel="noopener noreferrer" aria-label="View ${project.title} on Behance (opens in a new tab)"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#i-behance"/></svg></a>`;
}

function renderProjects() {
  const grid = document.querySelector("#projects-grid");
  const pageLabel = document.querySelector("#project-page-label");
  const previousButton = document.querySelector("#project-prev");
  const nextButton = document.querySelector("#project-next");

  if (!grid || !pageLabel || !previousButton || !nextButton) return;

  const pageCount = Math.max(1, Math.ceil(projects.length / projectsPerPage));
  const visibleProjects = projects.slice(
    currentProjectPage * projectsPerPage,
    (currentProjectPage + 1) * projectsPerPage
  );

  grid.innerHTML = visibleProjects.map((project) => `
    <article class="project-card">
      <div class="project-image-wrap">
        <img class="${project.imageClass}" src="${project.image}" alt="${project.title} interface preview">
      </div>
      <p class="project-category">${project.category}</p>
      <h3>${project.title}</h3>
      <p class="project-description">${project.description}</p>
      <span class="tag">Figma</span>
      <div class="project-actions">
        ${project.figmaUrls.length ? renderFigmaLinks(project) : renderProductType(project)}
        ${renderBehanceLink(project)}
      </div>
    </article>
  `).join("");

  pageLabel.textContent = `Page ${currentProjectPage + 1} of ${pageCount}`;
  grid.setAttribute("aria-label", `Project gallery, page ${currentProjectPage + 1}`);
  previousButton.disabled = currentProjectPage === 0;
  nextButton.disabled = currentProjectPage >= pageCount - 1;
}

function setupProjectPagination() {
  document.querySelector("#project-prev")?.addEventListener("click", () => {
    currentProjectPage = Math.max(0, currentProjectPage - 1);
    renderProjects();
  });

  document.querySelector("#project-next")?.addEventListener("click", () => {
    const pageCount = Math.max(1, Math.ceil(projects.length / projectsPerPage));
    currentProjectPage = Math.min(pageCount - 1, currentProjectPage + 1);
    renderProjects();
  });
}

function setupTypewriter() {
  const first = document.querySelector("#type-first");
  const firstRest = document.querySelector("#type-first-rest");
  const second = document.querySelector("#type-second");
  if (!first || !firstRest || !second) return;

  const NBSP = "\u00A0";
  const firstText = "The design is mine.";
  const secondText = "Enjoyment is yours.";

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    first.textContent = firstText.slice(0, 14);
    firstRest.textContent = firstText.slice(14);
    second.textContent = secondText;
    return;
  }

  let cancelled = false;
  const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

  async function animate() {
    while (!cancelled) {
      first.textContent = NBSP;
      firstRest.textContent = "";
      second.textContent = NBSP;
      await wait(520);

      for (let i = 1; i <= firstText.length; i++) {
        if (cancelled) return;
        first.textContent = firstText.slice(0, Math.min(i, 14)) || NBSP;
        firstRest.textContent = firstText.slice(14, i);
        await wait(58);
      }

      await wait(320);
      for (let i = 1; i <= secondText.length; i++) {
        if (cancelled) return;
        second.textContent = secondText.slice(0, i) || NBSP;
        await wait(58);
      }

      await wait(2800);
      for (let i = secondText.length - 1; i >= 0; i--) {
        if (cancelled) return;
        second.textContent = secondText.slice(0, i) || NBSP;
        await wait(28);
      }
      for (let i = firstText.length - 1; i >= 0; i--) {
        if (cancelled) return;
        first.textContent = firstText.slice(0, Math.min(i, 14)) || NBSP;
        firstRest.textContent = firstText.slice(14, i);
        await wait(24);
      }
      await wait(420);
    }
  }

  animate();
  window.addEventListener("pagehide", () => { cancelled = true; }, { once: true });
}

function setupScrollEffects() {
  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll('.site-header nav a, .site-header > a')];

  if (!("IntersectionObserver" in window)) {
    sections.forEach((section) => section.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("is-visible", entry.isIntersecting);
    });
  }, { threshold: 0.08, rootMargin: "-5% 0px -8% 0px" });

  const activeObserver = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;
    const activeId = visible.target.id;
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("active", isActive);
      if (isActive) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }, { threshold: [0.2, 0.45, 0.7], rootMargin: "-22% 0px -45% 0px" });

  sections.forEach((section) => {
    revealObserver.observe(section);
    activeObserver.observe(section);
  });
}

function setupHeroPointerEffect() {
  const hero = document.querySelector(".hero");
  if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  hero.addEventListener("pointermove", (event) => {
    const rect = hero.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const relativeX = x / rect.width - 0.5;
    const relativeY = y / rect.height - 0.5;

    hero.style.setProperty("--spotlight-x", `${x}px`);
    hero.style.setProperty("--spotlight-y", `${y}px`);
    hero.style.setProperty("--motion-x", `${relativeX * 14}px`);
    hero.style.setProperty("--motion-y", `${relativeY * 10}px`);
    hero.style.setProperty("--ambient-x", `${relativeX * -7}px`);
    hero.style.setProperty("--ambient-y", `${relativeY * -5}px`);
  });

  hero.addEventListener("pointerleave", () => {
    ["--spotlight-x", "--spotlight-y", "--motion-x", "--motion-y", "--ambient-x", "--ambient-y"]
      .forEach((property) => hero.style.removeProperty(property));
  });
}

function setupContactForm() {
  const form = document.querySelector("#contact-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
    window.location.href = `mailto:shaleekarashadi@gmail.com?subject=${subject}&body=${body}`;
  });
}

/* ===== Seasonal falling effect =====
   The season is picked from today's month and changes automatically:
   Dec-Feb winter (snow) | Mar-May spring (petals) | Jun-Aug summer (golden sparkles) | Sep-Nov autumn (leaves)
   To test a season, open the page with ?season=winter / spring / summer / autumn */
const SEASONS = {
  winter: { count: 24, colors: ["#ffffff", "#e9f1ff", "#7ec8f4", "#c3b6ff"], shape: "flake", size: [3, 6.5], speed: [0.4, 1.1], sway: 0.7, spin: 0.025, glow: true },
  spring: { count: 16, colors: ["#ff8fb8", "#ffc2d9", "#5fd08d", "#9be6b6"], shape: "petal", size: [5, 9], speed: [0.6, 1.4], sway: 1.2, spin: 0.03 },
  summer: { count: 20, colors: ["#ffb627", "#ffd479", "#fff4c9", "#3fd0e0"], shape: "dot", size: [1.5, 3.5], speed: [0.3, 0.9], sway: 0.8, glow: true, twinkle: true },
  autumn: { count: 14, colors: ["#c2410c", "#f08a4b", "#f2b84b", "#8f2c12", "#f7cd7a"], shape: "leaf", size: [7, 12], speed: [0.7, 1.6], sway: 1.5, spin: 0.04 }
};

function getSeason() {
  const forced = new URLSearchParams(window.location.search).get("season");
  if (forced && SEASONS[forced]) return forced;
  const month = new Date().getMonth(); // 0 = January
  if (month === 11 || month <= 1) return "winter";
  if (month <= 4) return "spring";
  if (month <= 7) return "summer";
  return "autumn";
}

function setupSeasonEffect() {
  const season = getSeason();
  // Colour theme: the CSS reads this attribute to recolour the whole page
  document.documentElement.dataset.season = season;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const cfg = SEASONS[season];
  const canvas = document.createElement("canvas");
  canvas.className = "season-canvas";
  canvas.setAttribute("aria-hidden", "true");
  canvas.dataset.season = season;
  document.body.prepend(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0, height = 0, running = true;
  const rand = (min, max) => min + Math.random() * (max - min);

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createParticle(startAnywhere) {
    return {
      x: rand(0, width),
      y: startAnywhere ? rand(0, height) : rand(-40, -5),
      r: rand(cfg.size[0], cfg.size[1]),
      vy: rand(cfg.speed[0], cfg.speed[1]),
      phase: rand(0, Math.PI * 2),
      swaySpeed: rand(0.008, 0.02),
      angle: rand(0, Math.PI * 2),
      color: cfg.colors[Math.floor(Math.random() * cfg.colors.length)],
      alpha: rand(0.35, 0.75)
    };
  }

  function drawParticle(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.fillStyle = p.color;
    let alpha = p.alpha;
    if (cfg.twinkle) alpha *= 0.55 + 0.45 * Math.sin(p.phase * 3);
    ctx.globalAlpha = Math.max(0, alpha);
    if (cfg.glow) { ctx.shadowColor = p.color; ctx.shadowBlur = p.r * 3; }

    if (cfg.shape === "dot") {
      ctx.beginPath();
      ctx.arc(0, 0, p.r, 0, Math.PI * 2);
      ctx.fill();
    } else if (cfg.shape === "flake") {
      // six-armed ice flower: each arm has two small side branches
      ctx.strokeStyle = p.color;
      ctx.lineWidth = Math.max(0.8, p.r * 0.14);
      ctx.lineCap = "round";
      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate((Math.PI / 3) * i);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -p.r);
        for (const t of [0.45, 0.75]) {
          const y = -p.r * t, b = p.r * 0.28;
          ctx.moveTo(0, y);
          ctx.lineTo(-b, y - b);
          ctx.moveTo(0, y);
          ctx.lineTo(b, y - b);
        }
        ctx.stroke();
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(0, 0, p.r * 0.14, 0, Math.PI * 2);
      ctx.fill();
    } else if (cfg.shape === "petal") {
      ctx.beginPath();
      ctx.moveTo(0, -p.r);
      ctx.bezierCurveTo(p.r, -p.r * 0.6, p.r * 0.7, p.r, 0, p.r * 0.8);
      ctx.bezierCurveTo(-p.r * 0.7, p.r, -p.r, -p.r * 0.6, 0, -p.r);
      ctx.fill();
    } else {
      // leaf: pointed oval with a centre vein
      ctx.beginPath();
      ctx.moveTo(0, -p.r);
      ctx.quadraticCurveTo(p.r * 0.9, 0, 0, p.r);
      ctx.quadraticCurveTo(-p.r * 0.9, 0, 0, -p.r);
      ctx.fill();
      ctx.globalAlpha = Math.max(0, alpha * 0.5);
      ctx.strokeStyle = "#191919";
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(0, -p.r);
      ctx.lineTo(0, p.r);
      ctx.stroke();
    }
    ctx.restore();
  }

  resize();
  const particles = Array.from({ length: cfg.count }, () => createParticle(true));

  // --- Animation loop. Built so the falling never stops:
  //  * one loop only (the id is tracked, so no duplicate loops after switching tabs)
  //  * movement uses elapsed time, so the speed is the same on any screen refresh rate
  //  * a drawing error cannot kill the loop (try/catch, then the particles are reset)
  //  * restarts after tab switch, bfcache restore, window focus, and if it ever stalls
  let rafId = 0, last = 0, lastTick = performance.now();

  function frame(now) {
    rafId = 0;
    if (document.hidden) return; // the visibilitychange handler restarts it
    try {
      const dt = last ? Math.min(3, (now - last) / 16.667) : 1;
      last = now;
      lastTick = now;
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.phase += p.swaySpeed * dt;
        p.x += Math.sin(p.phase) * cfg.sway * dt;
        p.y += p.vy * dt;
        p.angle += (cfg.spin || 0) * Math.sin(p.phase) * dt;
        if (!(p.y < height + 20) || p.x < -30 || p.x > width + 30 || Number.isNaN(p.x + p.y)) {
          Object.assign(p, createParticle(false));
        }
        drawParticle(p);
      }
    } catch (error) {
      console.warn("Season effect recovered from an error:", error);
      particles.forEach((p, i) => { particles[i] = createParticle(true); });
    }
    rafId = requestAnimationFrame(frame);
  }

  function start() {
    if (rafId || document.hidden) return;
    last = 0;
    rafId = requestAnimationFrame(frame);
  }

  function stop() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  }

  window.addEventListener("resize", () => { resize(); start(); });
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  window.addEventListener("pageshow", start);
  window.addEventListener("focus", start);
  // Watchdog: if the loop is alive but has not drawn for 1.5s while the page is visible, restart it
  window.setInterval(() => {
    if (!document.hidden && performance.now() - lastTick > 1500) { stop(); start(); }
  }, 2000);
  start();
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  setupProjectPagination();
  setupTypewriter();
  setupScrollEffects();
  setupHeroPointerEffect();
  setupContactForm();
  setupSeasonEffect();
});