// menu
const btn = document.getElementById("menu-btn");
const mobile = document.getElementById("mobile-menu");
btn.addEventListener("click", () => mobile.classList.toggle("hidden"));

// sticky header effect
const header = document.getElementById("mainHeader");
window.addEventListener("scroll", () => {
  if (window.scrollY > 60) header.classList.add("bg-gray-900", "shadow");
  else header.classList.remove("bg-gray-900", "shadow");
});

// scroll reveal
const obs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("show");
        obs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.2 }
);
document.querySelectorAll(".fade-in").forEach((el) => obs.observe(el));
