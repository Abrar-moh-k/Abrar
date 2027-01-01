document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "فتح القائمة");
    }));
    window.addEventListener("resize", () => {
      if (window.innerWidth > 720) {
        nav.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Progressive reveal: content remains visible when JavaScript is unavailable.
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    document.body.classList.add("motion-ready");
    const revealTargets = document.querySelectorAll(
      ".hero-copy, .hero-visual, .hero-bottom, .intro-grid, .section-heading, .focus-card, .principles-intro, .principles-list article, .vision-copy, .vision-art, .contact-layout"
    );
    revealTargets.forEach((element, index) => {
      element.classList.add("reveal");
      if (element.classList.contains("focus-card")) {
        element.style.setProperty("--reveal-delay", (index % 4) * 85 + "ms");
      } else if (element.matches(".principles-list article")) {
        element.style.setProperty("--reveal-delay", index * 100 + "ms");
      }
    });
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.13, rootMargin: "0px 0px -35px 0px" });
    revealTargets.forEach(element => observer.observe(element));
  }
});