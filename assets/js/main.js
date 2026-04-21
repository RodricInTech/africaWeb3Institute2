/**
 * AFRICA WEB3 INSTITUTE - MAIN JAVASCRIPT
 * Handles navbar analytics, mobile menu, smooth scroll, form handling
 */

// ============================================================
// NAVBAR STICKINESS & SCROLL EFFECTS
// ============================================================

const navbar = document.getElementById("navbar");
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("navbar--scrolled");
  } else {
    navbar.classList.remove("navbar--scrolled");
  }
});

// ============================================================
// MOBILE MENU TOGGLE
// ============================================================

navToggle.addEventListener("click", () => {
  const isActive = navMenu.classList.contains("active");
  if (isActive) {
    navMenu.classList.remove("active");
    navToggle.setAttribute("aria-expanded", "false");
  } else {
    navMenu.classList.add("active");
    navToggle.setAttribute("aria-expanded", "true");
  }
});

// Close mobile menu when clicking on a link
document.querySelectorAll(".navbar__link").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// ============================================================
// FORM HANDLING
// ============================================================

const communityForm = document.querySelector(".community-form");

if (communityForm) {
  communityForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Get form values
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const role = document.getElementById("role").value;
    const message = document.getElementById("message").value;

    // Simple validation
    if (!name || !email || !role || !message) {
      alert("Please fill in all fields");
      return;
    }

    // Log form data (in production, send to server)
    console.log("Form submitted:", { name, email, role, message });

    // Show success message
    alert(`Thank you ${name}! We'll be in touch soon at ${email}.`);

    // Reset form
    communityForm.reset();
  });
}

// ============================================================
// SMOOTH SCROLL ENHANCEMENTS
// ============================================================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href !== "#" && document.querySelector(href)) {
      e.preventDefault();
      const element = document.querySelector(href);
      const offsetTop = element.offsetTop - navbar.offsetHeight;

      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  });
});

// ============================================================
// ACTIVE LINK HIGHLIGHTING
// ============================================================

const navLinks = document.querySelectorAll(".navbar__link");
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - navbar.offsetHeight - 100;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").slice(1) === current) {
      link.classList.add("active");
    }
  });
});

// ============================================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================================

const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, observerOptions);

// Observe all cards and sections
document
  .querySelectorAll(".card, .publication-item, .event-item")
  .forEach((element) => {
    observer.observe(element);
  });

// ============================================================
// UTILITY: LOG PAGE LOAD TIME
// ============================================================

if (performance && performance.timing) {
  window.addEventListener("load", () => {
    const pageLoadTime =
      performance.timing.loadEventEnd - performance.timing.navigationStart;
    console.log(`Page loaded in ${pageLoadTime}ms`);
  });
}

// ============================================================
// ACCESSIBILITY: KEYBOARD NAVIGATION
// ============================================================

document.addEventListener("keydown", (e) => {
  // Close mobile menu on Escape
  if (e.key === "Escape" && navMenu.classList.contains("active")) {
    navMenu.classList.remove("active");
    navToggle.setAttribute("aria-expanded", "false");
  }
});
