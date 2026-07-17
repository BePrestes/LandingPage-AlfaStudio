document.addEventListener("DOMContentLoaded", () => {
  mobileMenu();
  smoothScroll();
  headerScroll();
  revealElements();
  faq();
  scrollSpy();
  backToTop();
});

function mobileMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".nav-menu");
  const links = document.querySelectorAll(".nav-menu a");

  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    menu.classList.toggle("active");
    toggle.setAttribute(
      "aria-expanded",
      menu.classList.contains("active") ? "true" : "false"
    );
  });

  links.forEach(link => {
    link.addEventListener("click", () => {
      menu.classList.remove("active");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function smoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });
}

function headerScroll() {
  const header = document.querySelector(".header");
  if (!header) return;

  const toggleHeaderState = () => {
    header.classList.toggle("scrolled", window.scrollY > 20);
  };

  toggleHeaderState();
  window.addEventListener("scroll", toggleHeaderState, { passive: true });
}

function revealElements() {
  const sections = document.querySelectorAll("section");
  if (!sections.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    { threshold: 0.15 }
  );

  sections.forEach(section => {
    section.classList.add("hidden");
    observer.observe(section);
  });
}

function faq() {
  const details = document.querySelectorAll("details");
  if (!details.length) return;

  details.forEach(item => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;

      details.forEach(other => {
        if (other !== item) {
          other.removeAttribute("open");
        }
      });
    });
  });
}

function scrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-menu a");

  if (!sections.length || !navLinks.length) return;

  const updateActiveLink = () => {
    let current = "";

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  };

  updateActiveLink();
  window.addEventListener("scroll", updateActiveLink, { passive: true });
}

function backToTop() {
  const button = document.querySelector(".back-to-top");
  if (!button) return;

  const updateButtonState = () => {
    if (window.scrollY > 500) {
      button.classList.add("show");
    } else {
      button.classList.remove("show");
    }
  };

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  updateButtonState();
  window.addEventListener("scroll", updateButtonState, { passive: true });
}


