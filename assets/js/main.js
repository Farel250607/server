/**
 * Main Script - Portfolio M Farel Fresh Dani
 * Lightweight vanilla JS with 3D Hero Network Canvas, 3D Tilt, and FLIP Filter.
 */
(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const supportsFineHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Fast 3D Welcome Intro with Logo Zoom-Through (skips on hash links & reduced motion)
  const introEl = document.querySelector("#intro-3d");
  if (introEl) {
    if (prefersReducedMotion || window.location.hash) {
      introEl.remove();
    } else {
      let introDismissed = false;
      function dismissIntro() {
        if (introDismissed) return;
        introDismissed = true;
        introEl.classList.add("is-leaving");
        window.setTimeout(() => introEl.remove(), 680);
      }

      introEl.addEventListener("click", dismissIntro);
      window.setTimeout(dismissIntro, 740);
    }
  }

  const header = document.querySelector("#header");
  const headerToggleBtn = document.querySelector(".header-toggle");
  const backdrop = document.querySelector(".header-backdrop");

  function setMenuState(open) {
    if (!header || !headerToggleBtn) return;
    header.classList.toggle("header-show", open);
    headerToggleBtn.setAttribute("aria-expanded", String(open));
    const icon = headerToggleBtn.querySelector("i");
    if (icon) {
      icon.classList.toggle("bi-list", !open);
      icon.classList.toggle("bi-x", open);
    }
    if (backdrop) {
      backdrop.classList.toggle("is-active", open);
    }
  }

  if (headerToggleBtn && header) {
    headerToggleBtn.addEventListener("click", () => {
      setMenuState(!header.classList.contains("header-show"));
    });
  }

  if (backdrop) {
    backdrop.addEventListener("click", () => setMenuState(false));
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && header && header.classList.contains("header-show")) {
      setMenuState(false);
    }
  });

  document.querySelectorAll("#navmenu a").forEach((link) => {
    link.addEventListener("click", () => {
      if (header && header.classList.contains("header-show")) {
        setMenuState(false);
      }
    });
  });

  // Scroll-top & Navmenu Scrollspy throttled via requestAnimationFrame
  const scrollTopBtn = document.querySelector("#scroll-top");
  const navLinks = Array.from(document.querySelectorAll(".navmenu a"));

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function revealVisibleFallback() {
    const triggerBottom = window.innerHeight + 120;
    document.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((el) => {
      if (el.closest(".is-hidden")) return;
      if (el.getBoundingClientRect().top <= triggerBottom) {
        el.classList.add("is-visible");
      }
    });
  }

  function updateOnScroll() {
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle("active", window.scrollY > 100);
    }

    revealVisibleFallback();

    const position = window.scrollY + 200;
    navLinks.forEach((link) => {
      if (!link.hash) return;
      const section = document.querySelector(link.hash);
      if (!section) return;
      const inView =
        position >= section.offsetTop &&
        position <= section.offsetTop + section.offsetHeight;
      link.classList.toggle("active", inView);
    });
  }

  let scrollTicking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(() => {
          updateOnScroll();
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    },
    { passive: true }
  );
  updateOnScroll();

  // Lightweight 3D reveal animations via IntersectionObserver + immediate fallback
  const revealItems = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealItems.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "140px 0px 140px 0px" }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
    revealVisibleFallback();
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  // Animate skills progress bars when scrolled into view
  const skillSections = document.querySelectorAll(".skills-animation");
  if ("IntersectionObserver" in window && skillSections.length) {
    const skillsObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.querySelectorAll(".progress-bar").forEach((bar) => {
            const val = bar.getAttribute("aria-valuenow");
            if (val) bar.style.width = `${val}%`;
          });
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.25 }
    );
    skillSections.forEach((section) => skillsObserver.observe(section));
  } else {
    skillSections.forEach((section) => {
      section.querySelectorAll(".progress-bar").forEach((bar) => {
        const val = bar.getAttribute("aria-valuenow");
        if (val) bar.style.width = `${val}%`;
      });
    });
  }

  // Hero 3D Network Mesh Canvas & Cursor-Following 3D Parallax
  function initHero3D() {
    const heroSection = document.querySelector("#hero");
    const canvas = document.querySelector("#hero-3d-canvas");
    const heroContent = document.querySelector(".hero-3d-content");
    const heroBg = heroSection ? heroSection.querySelector("img") : null;
    if (!heroSection || !canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isMobile = window.innerWidth <= 768;
    const nodeCount = isMobile ? 28 : 54;
    const radius = isMobile ? 165 : 250;
    const linkDist = isMobile ? 135 : 185;
    const cursorLinkDist = isMobile ? 160 : 220;
    const fov = 420;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let isVisible = true;
    let angleY = 0;
    let angleX = 0.2;

    let targetNormX = 0;
    let targetNormY = 0;
    let smoothNormX = 0;
    let smoothNormY = 0;

    let pointerActive = false;
    let pointerX = 0;
    let pointerY = 0;
    let cx = 0;
    let cy = 0;

    // Generate 3D points distributed around a Fibonacci sphere
    const nodes = Array.from({ length: nodeCount }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const rJitter = radius * (0.82 + ((i * 37) % 100) / 300);
      return {
        x: rJitter * Math.sin(phi) * Math.cos(theta),
        y: rJitter * Math.sin(phi) * Math.sin(theta),
        z: rJitter * Math.cos(phi)
      };
    });

    function resize() {
      const rect = heroSection.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!pointerActive) {
        cx = width * (isMobile ? 0.5 : 0.42);
        cy = height * 0.5;
      }
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });

    function updatePointer(clientX, clientY) {
      const rect = heroSection.getBoundingClientRect();
      pointerX = clientX - rect.left;
      pointerY = clientY - rect.top;
      targetNormX = pointerX / rect.width - 0.5;
      targetNormY = pointerY / rect.height - 0.5;
      pointerActive = true;
    }

    heroSection.addEventListener(
      "mousemove",
      (e) => updatePointer(e.clientX, e.clientY),
      { passive: true }
    );

    heroSection.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches && e.touches[0]) {
          updatePointer(e.touches[0].clientX, e.touches[0].clientY);
        }
      },
      { passive: true }
    );

    heroSection.addEventListener("mouseleave", () => {
      pointerActive = false;
      targetNormX = 0;
      targetNormY = 0;
    });

    function renderFrame() {
      if (!isVisible || document.hidden) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Smoothly interpolate pointer values for 60fps 3D motion
      smoothNormX += (targetNormX - smoothNormX) * 0.08;
      smoothNormY += (targetNormY - smoothNormY) * 0.08;

      const defaultCx = width * (isMobile ? 0.5 : 0.42);
      const defaultCy = height * 0.5;
      const targetCx = pointerActive ? defaultCx + (pointerX - defaultCx) * 0.48 : defaultCx;
      const targetCy = pointerActive ? defaultCy + (pointerY - defaultCy) * 0.48 : defaultCy;

      cx += (targetCx - cx) * 0.07;
      cy += (targetCy - cy) * 0.07;

      // Apply multi-layer 3D parallax to background image & hero text
      if (heroBg) {
        heroBg.style.transform = `scale(1.06) translate3d(${(-smoothNormX * 26).toFixed(1)}px, ${(-smoothNormY * 18).toFixed(1)}px, 0)`;
      }
      if (heroContent) {
        heroContent.style.transform = `perspective(1000px) rotateX(${(-smoothNormY * 10).toFixed(2)}deg) rotateY(${(smoothNormX * 14).toFixed(2)}deg) translate3d(${(smoothNormX * 20).toFixed(1)}px, ${(smoothNormY * 14).toFixed(1)}px, 0)`;
      }

      angleY += 0.003 + smoothNormX * 0.022;
      angleX += (0.18 + smoothNormY * 0.75 - angleX) * 0.06;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const projected = nodes.map((n) => {
        const x1 = n.x * cosY - n.z * sinY;
        const z1 = n.z * cosY + n.x * sinY;
        const y2 = n.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + n.y * sinX;

        const scale = fov / (fov + z2 + 320);
        return {
          x3d: x1,
          y3d: y2,
          z3d: z2,
          sx: cx + x1 * scale,
          sy: cy + y2 * scale,
          scale
        };
      });

      // Draw 3D mesh edges
      ctx.lineWidth = 1.1;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dx = a.x3d - b.x3d;
          const dy = a.y3d - b.y3d;
          const dz = a.z3d - b.z3d;
          const dist = Math.hypot(dx, dy, dz);
          if (dist < linkDist) {
            const depthAlpha = Math.max(0.16, Math.min(0.62, ((a.scale + b.scale) * 0.5 - 0.4) * 0.95));
            const alpha = (1 - dist / linkDist) * depthAlpha;
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      // Draw interactive connections from cursor to nearby 3D nodes
      if (pointerActive) {
        const glow = ctx.createRadialGradient(pointerX, pointerY, 0, pointerX, pointerY, 110);
        glow.addColorStop(0, "rgba(56, 189, 248, 0.22)");
        glow.addColorStop(1, "rgba(56, 189, 248, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pointerX, pointerY, 110, 0, Math.PI * 2);
        ctx.fill();

        ctx.lineWidth = 1.3;
        for (let i = 0; i < projected.length; i++) {
          const p = projected[i];
          const dist = Math.hypot(p.sx - pointerX, p.sy - pointerY);
          if (dist < cursorLinkDist) {
            const alpha = (1 - dist / cursorLinkDist) * 0.65;
            ctx.strokeStyle = `rgba(125, 211, 252, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(pointerX, pointerY);
            ctx.lineTo(p.sx, p.sy);
            ctx.stroke();
          }
        }
      }

      // Draw 3D glowing nodes sorted back-to-front
      projected.sort((a, b) => b.z3d - a.z3d);
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const r = Math.max(1.8, 3.8 * p.scale);
        const alpha = Math.max(0.28, Math.min(0.95, p.scale * 0.95));
        ctx.fillStyle = `rgba(125, 211, 252, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(renderFrame);
    }

    function startLoop() {
      if (!rafId && isVisible && !document.hidden) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    }

    if ("IntersectionObserver" in window) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0].isIntersecting;
          if (isVisible) startLoop();
        },
        { threshold: 0.05 }
      );
      heroObserver.observe(heroSection);
    }

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && isVisible) startLoop();
    });

    startLoop();
  }
  initHero3D();

  // Interactive 3D Tilt + Dynamic Glare on Cards & Frames
  function init3DTilt() {
    if (prefersReducedMotion || !supportsFineHover) return;

    const tiltTargets = document.querySelectorAll(
      ".portfolio-card, .stats-item, .about-photo, .certificate-frame"
    );

    tiltTargets.forEach((el) => {
      el.classList.add("tilt-3d");
      const maxTilt = el.classList.contains("certificate-frame") ? 5 : 8;
      let framePending = false;
      let latestEvent = null;

      function applyTilt() {
        framePending = false;
        if (!latestEvent) return;
        const rect = el.getBoundingClientRect();
        const relX = (latestEvent.clientX - rect.left) / rect.width;
        const relY = (latestEvent.clientY - rect.top) / rect.height;
        const rotateY = (relX - 0.5) * maxTilt * 2;
        const rotateX = (0.5 - relY) * maxTilt * 2;

        el.style.transition = "transform 0.1s ease-out, box-shadow 0.3s ease";
        el.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -4px, 8px)`;
        el.style.setProperty("--glare-x", `${(relX * 100).toFixed(1)}%`);
        el.style.setProperty("--glare-y", `${(relY * 100).toFixed(1)}%`);
        el.style.setProperty("--glare-opacity", "1");
      }

      el.addEventListener("mousemove", (e) => {
        latestEvent = e;
        if (!framePending) {
          framePending = true;
          window.requestAnimationFrame(applyTilt);
        }
      });

      el.addEventListener("mouseleave", () => {
        latestEvent = null;
        el.style.transition = "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease";
        el.style.transform = "";
        el.style.setProperty("--glare-opacity", "0");
      });
    });
  }
  init3DTilt();

  // Typed.js Hero Effect
  const typedEl = document.querySelector(".typed");
  if (typedEl && typeof Typed !== "undefined") {
    const rawItems = typedEl.getAttribute("data-typed-items") || "";
    const strings = rawItems
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    if (strings.length) {
      new Typed(".typed", {
        strings,
        loop: true,
        typeSpeed: 90,
        backSpeed: 45,
        backDelay: 2000
      });
    }
  }

  // PureCounter Stats
  if (typeof PureCounter !== "undefined" && document.querySelector(".purecounter")) {
    new PureCounter();
  }

  // GLightbox Certificate Preview
  if (typeof GLightbox !== "undefined" && document.querySelector(".glightbox")) {
    GLightbox({ selector: ".glightbox" });
  }

  // Portfolio Category Filter with 3D Exit, FLIP Move & Staggered 3D Enter
  const filterButtons = document.querySelectorAll(".portfolio-filters .filter-btn");
  const portfolioItems = Array.from(document.querySelectorAll(".portfolio-item"));
  const portfolioGrid = document.querySelector(".portfolio-grid");

  if (filterButtons.length && portfolioItems.length) {
    let activeFilter = "*";
    let exitTimer = null;
    let cleanupTimer = null;

    function clearItemAnimationStyles(item) {
      item.style.transition = "";
      item.style.transitionDelay = "";
      item.style.transform = "";
      item.style.opacity = "";
    }

    function cancelPendingTimers() {
      if (exitTimer) {
        clearTimeout(exitTimer);
        exitTimer = null;
      }
      if (cleanupTimer) {
        clearTimeout(cleanupTimer);
        cleanupTimer = null;
      }
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter") || "*";
        if (filter === activeFilter) return;
        activeFilter = filter;

        filterButtons.forEach((other) => {
          const isActive = other === btn;
          other.classList.toggle("filter-active", isActive);
          other.setAttribute("aria-pressed", String(isActive));
        });

        cancelPendingTimers();

        if (prefersReducedMotion) {
          portfolioItems.forEach((item) => {
            const match = filter === "*" || item.classList.contains(filter);
            item.classList.toggle("is-hidden", !match);
            if (match) item.classList.add("is-visible");
          });
          return;
        }

        // Reset any interrupted animation state before measuring
        portfolioItems.forEach((item) => {
          if (item.dataset.leaving === "1") {
            item.classList.add("is-hidden");
            delete item.dataset.leaving;
          }
          clearItemAnimationStyles(item);
        });

        const leaving = [];
        portfolioItems.forEach((item) => {
          const isVisible = !item.classList.contains("is-hidden");
          const match = filter === "*" || item.classList.contains(filter);
          if (isVisible && !match) {
            leaving.push(item);
            item.dataset.leaving = "1";
          }
        });

        function runFlipAndEnter() {
          const firstRects = new Map();
          portfolioItems.forEach((item) => {
            if (!item.classList.contains("is-hidden") && item.dataset.leaving !== "1") {
              firstRects.set(item, item.getBoundingClientRect());
            }
          });

          const staying = [];
          const entering = [];

          portfolioItems.forEach((item) => {
            const wasVisible = firstRects.has(item);
            const match = filter === "*" || item.classList.contains(filter);
            delete item.dataset.leaving;
            clearItemAnimationStyles(item);

            item.classList.toggle("is-hidden", !match);
            if (match) item.classList.add("is-visible");

            if (match && wasVisible) {
              staying.push(item);
            } else if (match && !wasVisible) {
              entering.push(item);
              item.style.opacity = "0";
              item.style.transform = "perspective(900px) rotateX(14deg) translate3d(0, 18px, -24px) scale(0.92)";
            }
          });

          staying.forEach((item) => {
            const first = firstRects.get(item);
            const last = item.getBoundingClientRect();
            const dx = first.left - last.left;
            const dy = first.top - last.top;
            if (dx !== 0 || dy !== 0) {
              item.style.transition = "none";
              item.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
            }
          });

          if (portfolioGrid) {
            void portfolioGrid.offsetHeight;
          }

          window.requestAnimationFrame(() => {
            staying.forEach((item) => {
              item.style.transition = "transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)";
              item.style.transform = "translate3d(0, 0, 0)";
            });

            entering.forEach((item, index) => {
              const delay = Math.min(index * 45, 270);
              item.style.transition = "opacity 0.34s ease, transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)";
              item.style.transitionDelay = `${delay}ms`;
              item.style.opacity = "1";
              item.style.transform = "perspective(900px) rotateX(0deg) translate3d(0, 0, 0) scale(1)";
            });
          });

          cleanupTimer = window.setTimeout(() => {
            portfolioItems.forEach(clearItemAnimationStyles);
            cleanupTimer = null;
          }, 720);
        }

        if (leaving.length) {
          window.requestAnimationFrame(() => {
            leaving.forEach((item) => {
              item.style.transition = "opacity 0.2s ease, transform 0.22s cubic-bezier(0.4, 0, 1, 1)";
              item.style.opacity = "0";
              item.style.transform = "perspective(900px) rotateX(-12deg) scale(0.84)";
            });
          });

          exitTimer = window.setTimeout(() => {
            exitTimer = null;
            runFlipAndEnter();
          }, 210);
        } else {
          runFlipAndEnter();
        }
      });
    });
  }
})();
