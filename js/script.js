/* ============================================================
   Michael Rojo Gomez — Portfolio Scripts
   ============================================================ */
(function () {
  "use strict";

  /* ── Custom cursor ── */
  const cursor = document.querySelector(".cursor");

  if (cursor && window.matchMedia("(hover: hover)").matches) {
    document.addEventListener("mousemove", (e) => {
      cursor.style.left = e.clientX + "px";
      cursor.style.top  = e.clientY + "px";
    });

    document.querySelectorAll("a, button, .work-item, .featured-item").forEach((el) => {
      el.addEventListener("mouseenter", () => cursor.classList.add("hover"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("hover"));
    });
  }

  /* ── Active nav link ── */
  const page = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a[data-page]").forEach((link) => {
    if (link.dataset.page === page) link.classList.add("active");
  });

  /* ── Nav scroll state ── */
  const navEl = document.querySelector("nav");
  if (navEl) {
    const onScroll = () => navEl.classList.toggle("scrolled", window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ── Scroll reveal ── */
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || 0;
            setTimeout(() => entry.target.classList.add("visible"), delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
  }

  /* ── Work list hover image preview ── */
  const preview = document.querySelector(".work-item-preview");
  if (preview) {
    const items = document.querySelectorAll(".work-item[data-preview]");

    document.addEventListener("mousemove", (e) => {
      preview.style.left = e.clientX + "px";
      preview.style.top  = e.clientY - 40 + "px";
    });

    items.forEach((item) => {
      item.addEventListener("mouseenter", () => {
        const src = item.dataset.preview;
        preview.querySelector("img").src = src;
        preview.classList.add("visible");
      });
      item.addEventListener("mouseleave", () => {
        preview.classList.remove("visible");
      });
    });
  }

  /* ── Stagger hero text on load ── */
  document.querySelectorAll(".hero-stagger").forEach((el, i) => {
    el.style.animationDelay = `${i * 0.1}s`;
    el.classList.add("stagger-in");
  });

})();
