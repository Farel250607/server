/**
 * Main Script - Portfolio M Farel Fresh Dani
 * Lightweight vanilla JS with IntersectionObserver and rAF scroll handling.
 */
(function () {
  "use strict";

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

  function updateOnScroll() {
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle("active", window.scrollY > 100);
    }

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

  // Lightweight reveal animations via IntersectionObserver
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
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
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

  // Portfolio Category Filter with smooth FLIP & staggered reveal animation
  const filterButtons = document.querySelectorAll(".portfolio-filters .filter-btn");
  const portfolioItems = Array.from(document.querySelectorAll(".portfolio-item"));
  const portfolioGrid = document.querySelector(".portfolio-grid");

  if (filterButtons.length && portfolioItems.length) {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let activeFilter = "*";
    let filterCleanupTimer = null;

    function clearItemAnimationStyles(item) {
      item.style.transition = "";
      item.style.transitionDelay = "";
      item.style.transform = "";
      item.style.opacity = "";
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

        if (prefersReducedMotion) {
          portfolioItems.forEach((item) => {
            const match = filter === "*" || item.classList.contains(filter);
            item.classList.toggle("is-hidden", !match);
          });
          return;
        }

        if (filterCleanupTimer) {
          clearTimeout(filterCleanupTimer);
          filterCleanupTimer = null;
        }

        // First: capture current positions of visible cards
        const firstRects = new Map();
        portfolioItems.forEach((item) => {
          clearItemAnimationStyles(item);
          if (!item.classList.contains("is-hidden")) {
            firstRects.set(item, item.getBoundingClientRect());
          }
        });

        const staying = [];
        const entering = [];

        portfolioItems.forEach((item) => {
          const wasVisible = firstRects.has(item);
          const match = filter === "*" || item.classList.contains(filter);

          item.classList.toggle("is-hidden", !match);

          if (match && wasVisible) {
            staying.push(item);
          } else if (match && !wasVisible) {
            entering.push(item);
            item.style.opacity = "0";
            item.style.transform = "translate3d(0, 16px, 0) scale(0.94)";
          }
        });

        // Invert: offset staying cards back to their previous positions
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

        // Play: animate staying cards to new slots & stagger entering cards in
        window.requestAnimationFrame(() => {
          staying.forEach((item) => {
            item.style.transition = "transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)";
            item.style.transform = "translate3d(0, 0, 0)";
          });

          entering.forEach((item, index) => {
            const delay = Math.min(index * 45, 270);
            item.style.transition = "opacity 0.34s ease, transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)";
            item.style.transitionDelay = `${delay}ms`;
            item.style.opacity = "1";
            item.style.transform = "translate3d(0, 0, 0) scale(1)";
          });
        });

        filterCleanupTimer = window.setTimeout(() => {
          portfolioItems.forEach(clearItemAnimationStyles);
          filterCleanupTimer = null;
        }, 700);
      });
    });
  }
})();
