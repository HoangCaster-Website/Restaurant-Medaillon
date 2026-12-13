if ("IntersectionObserver" in window && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.replace("reveal-pending", "reveal-visible");
        observer.unobserve(entry.target);
      }
    }
  }, { rootMargin: "0px 0px -5% 0px" });

  for (const element of document.querySelectorAll("[data-reveal]")) {
    element.classList.add("reveal-pending");
    observer.observe(element);
  }
}
