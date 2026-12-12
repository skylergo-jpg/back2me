(function () {
  const header = document.querySelector(".site-header");
  if (!header) return;

  let lastScrollY = window.scrollY;
  const threshold = 12;

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;

    // Always show header at the top of the page
    if (currentScrollY <= 10) {
      header.classList.remove("header-hidden", "header-scrolled");
      lastScrollY = currentScrollY;
      return;
    }

    header.classList.add("header-scrolled");

    // Ignore tiny scroll jitter
    if (Math.abs(currentScrollY - lastScrollY) < threshold) return;

    if (currentScrollY > lastScrollY && currentScrollY > header.offsetHeight) {
      // Scrolling down -> hide
      header.classList.add("header-hidden");
    } else {
      // Scrolling up -> reveal
      header.classList.remove("header-hidden");
    }

    lastScrollY = currentScrollY;
  }, { passive: true });
})();