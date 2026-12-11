document.getElementById("year").textContent = new Date().getFullYear();

const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");

const closeMenu = () => {
  const menu = document.querySelector("#mainMenu");
  if (menu && menu.classList.contains("show") && window.bootstrap) {
    bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }
};

navLinks.forEach((link) => link.addEventListener("click", closeMenu));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-35% 0px -55%", threshold: 0 }
);

sections.forEach((section) => observer.observe(section));