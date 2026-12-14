(function () {
  const header = document.querySelector(".site-header");
  const mobileNav = document.querySelector(".main-nav");
  if (!header && !mobileNav) return;

  let lastScrollY = window.scrollY;
  const threshold = 10;

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;

    // Always visible at the very top of the page
    if (currentScrollY <= 12) {
      if (header) header.classList.remove("header-hidden", "header-glass");
      if (mobileNav) mobileNav.classList.remove("nav-hidden");
      lastScrollY = currentScrollY;
      return;
    }

    if (header) header.classList.add("header-glass");

    // Ignore tiny scroll movements
    if (Math.abs(currentScrollY - lastScrollY) < threshold) return;

    if (currentScrollY > lastScrollY && currentScrollY > 70) {
      // Scrolling down -> desktop header slides up, mobile dock slides down
      if (header) header.classList.add("header-hidden");
      if (mobileNav) mobileNav.classList.add("nav-hidden");
    } else {
      // Scrolling up -> reveal both smoothly
      if (header) header.classList.remove("header-hidden");
      if (mobileNav) mobileNav.classList.remove("nav-hidden");
    }

    lastScrollY = currentScrollY;
  }, { passive: true });
})();