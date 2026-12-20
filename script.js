/* ==========================================================================
   Kishore — Portfolio JavaScript
   Beginner-friendly, dependency-free vanilla JS.
   Each feature is grouped in its own small section below.
   ========================================================================== */

// Mark document as JS-enabled so CSS scroll-reveal animations activate safely
document.documentElement.classList.add("js-enabled");

document.addEventListener("DOMContentLoaded", () => {
  initCurrentYear();
  initMobileNav();
  initScrollEffects();
  initActiveNavHighlight();
  initScrollReveal();
  initHeroTyping();
  initSkillsFilter();
  initProjectModal();
  initCertificateModal();
});

/* ---------- 1. Footer Current Year ---------- */
function initCurrentYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* ---------- 2. Mobile Navigation Drawer ---------- */
function initMobileNav() {
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;

  const setOpen = (isOpen) => {
    toggle.classList.toggle("is-open", isOpen);
    menu.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  };

  toggle.addEventListener("click", () => {
    const isCurrentlyOpen = menu.classList.contains("is-open");
    setOpen(!isCurrentlyOpen);
  });

  // Close mobile menu when a link is clicked
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  // Close mobile menu on Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
}

/* ---------- 3. Header Scroll State, Progress Bar & Back-to-Top ---------- */
function initScrollEffects() {
  const header = document.getElementById("site-header");
  const backToTop = document.getElementById("back-to-top");
  const progressBar = document.getElementById("scroll-progress");

  const handleScroll = () => {
    const scrollY = window.scrollY;
    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 24);
    }
    if (backToTop) {
      backToTop.classList.toggle("is-visible", scrollY > 450);
    }
    if (progressBar) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const percent = scrollable > 0 ? Math.min(100, (scrollY / scrollable) * 100) : 0;
      progressBar.style.width = `${percent}%`;
    }
  };

  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* ---------- 4. Active Navigation Link Highlighting ---------- */
function initActiveNavHighlight() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav__link");
  if (!sections.length || !navLinks.length || !("IntersectionObserver" in window)) {
    return;
  }

  const updateActiveLink = (sectionId) => {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${sectionId}`;
      link.classList.toggle("is-active", isMatch);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          updateActiveLink(entry.target.id);
        }
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px",
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ---------- 5. Scroll-Reveal Animations ---------- */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ---------- 6. Subtle Hero Typing Effect ---------- */
function initHeroTyping() {
  const target = document.getElementById("typed-role");
  if (!target) return;

  // Respect user's reduced-motion preference
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const roles = [
    "BCA Student",
    "C++ Developer",
    "Java Programmer",
    "Web Developer",
    "Tech Enthusiast",
  ];

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = true;

  const type = () => {
    const currentText = roles[roleIndex];

    if (isDeleting) {
      charIndex -= 1;
    } else {
      charIndex += 1;
    }

    target.textContent = currentText.slice(0, charIndex);

    let delay = isDeleting ? 45 : 85;

    if (!isDeleting && charIndex === currentText.length) {
      isDeleting = true;
      delay = 1900;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 350;
    }

    window.setTimeout(type, delay);
  };

  window.setTimeout(type, 1800);
}

/* ---------- 7. Interactive Skills Category Filter ---------- */
function initSkillsFilter() {
  const buttons = document.querySelectorAll(".filter-btn");
  const groups = document.querySelectorAll("#skills-grid .skill-group");
  if (!buttons.length || !groups.length) return;

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      buttons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });

      groups.forEach((group) => {
        const shouldShow = filter === "all" || group.dataset.group === filter;
        group.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });
}

/* ---------- 8. Project Details Modal ---------- */
// Edit the object below to update descriptions, highlights, and tags for each project.
const PROJECT_DETAILS = {
  train: {
    eyebrow: "Project 01 · C++",
    title: "C++ Train Reservation System",
    description:
      "A C++ application focused on modeling train reservation workflows in a structured, menu-driven program.",
    highlights: [
      "Organizes train and passenger reservation data using core C++ concepts.",
      "Demonstrates structured control flow for viewing details and handling booking actions.",
    ],
    tags: ["C++", "OOP", "Console App"],
    sourceUrl: null, // Set to a real repository URL when available
  },
  banking: {
    eyebrow: "Project 02 · C++",
    title: "C++ Banking Management System",
    description:
      "A C++ project designed around basic banking operations and account record management.",
    highlights: [
      "Models core operations such as account details, balance viewing, and transactions.",
      "Applies structured programming and C++ classes/functions for cleaner logic.",
    ],
    tags: ["C++", "OOP", "Console App"],
    sourceUrl: null, // Set to a real repository URL when available
  },
  travelgo: {
    eyebrow: "Project 03 · Academic Mini Project",
    title: "TravelGo – Travel Booking Mini Project",
    description:
      "Developed a full-stack travel booking application with user registration, login, destination browsing and booking management using MySQL.",
    highlights: [
      "A travel booking application developed to help users explore destinations and manage travel bookings.",
      "Security: Password hashing and password reset functionality implemented.",
      "Impact: Demonstrates practical web development and database integration.",
      "Deployment: Previously explored deployment using Render Free Tier; currently not publicly accessible.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MySQL"],
    sourceUrl: null,
  },
};

function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");
  const eyebrowEl = document.getElementById("modal-eyebrow");
  const titleEl = document.getElementById("modal-title");
  const descEl = document.getElementById("modal-desc");
  const listEl = document.getElementById("modal-highlights");
  const tagsEl = document.getElementById("modal-tags");
  const sourceLinkEl = document.getElementById("modal-source-link");

  if (!modal || !closeBtn) return;

  let lastTrigger = null;

  const openModal = (projectKey, trigger) => {
    const data = PROJECT_DETAILS[projectKey];
    if (!data) return;

    lastTrigger = trigger;
    eyebrowEl.textContent = data.eyebrow;
    titleEl.textContent = data.title;
    descEl.textContent = data.description;

    listEl.innerHTML = "";
    data.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      listEl.appendChild(li);
    });

    tagsEl.innerHTML = "";
    data.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = tag;
      tagsEl.appendChild(span);
    });

    // Show the Source Code button only when a real repository URL is configured
    if (sourceLinkEl) {
      if (data.sourceUrl) {
        sourceLinkEl.hidden = false;
        sourceLinkEl.setAttribute("href", data.sourceUrl);
        sourceLinkEl.setAttribute("target", "_blank");
        sourceLinkEl.setAttribute("rel", "noopener noreferrer");
      } else {
        sourceLinkEl.hidden = true;
        sourceLinkEl.setAttribute("href", "#");
        sourceLinkEl.removeAttribute("target");
        sourceLinkEl.removeAttribute("rel");
      }
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  };

  document.querySelectorAll("[data-project]").forEach((button) => {
    button.addEventListener("click", () => {
      openModal(button.dataset.project, button);
    });
  });

  closeBtn.addEventListener("click", closeModal);

  modal.querySelectorAll("[data-close-modal='true']").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

/* ---------- 9. Certificate Preview Modal ---------- */
const CERTIFICATES = {
  "cpp-scholarhat": {
    issuer: "ScholarHat",
    title: "C++ Programming – ScholarHat",
    pdf: "assets/certificates/scholarhat-cpp.pdf",
    previewContainerId: "cert-preview-scholarhat",
    available: false,
  },
};

async function checkFileExists(url) {
  try {
    let response = await fetch(url, { method: "HEAD", cache: "no-store" });
    if (response.status === 405 || response.status === 501) {
      response = await fetch(url, { method: "GET", cache: "no-store" });
    }
    if (!response.ok) return false;
    const contentType = (response.headers.get("content-type") || "").toLowerCase();
    // Avoid treating an SPA HTML 404 fallback page as a valid PDF
    return !contentType.includes("text/html");
  } catch {
    return false;
  }
}

function renderMissingCertMessage(container, pdfPath) {
  container.innerHTML = "";
  const box = document.createElement("div");
  box.className = "cert-preview__placeholder";
  box.innerHTML = `
    <div class="cert-preview__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M7 9h10M7 13h6" stroke-linecap="round" />
        <circle cx="16.5" cy="15.5" r="3" />
        <path d="M15.5 18.3l-.5 2.7 1.5-.9 1.5.9-.5-2.7" stroke-linejoin="round" />
      </svg>
    </div>
    <span class="cert-preview__label">Certificate PDF Not Found</span>
    <span class="cert-preview__sub">
      Place your file at <code>${pdfPath}</code> to preview it here.
    </span>
  `;
  container.appendChild(box);
}

function initCertificateModal() {
  const modal = document.getElementById("cert-modal");
  const closeBtn = document.getElementById("cert-modal-close");
  const issuerEl = document.getElementById("cert-modal-issuer");
  const titleEl = document.getElementById("cert-modal-title");
  const frameEl = document.getElementById("cert-modal-frame");
  const openLinkEl = document.getElementById("cert-modal-open-link");

  if (!modal || !closeBtn || !frameEl) return;

  // Check whether each configured certificate PDF exists and render inline preview if present
  Object.values(CERTIFICATES).forEach(async (cert) => {
    const previewContainer = document.getElementById(cert.previewContainerId);
    const exists = await checkFileExists(cert.pdf);
    cert.available = exists;

    if (!previewContainer) return;

    if (exists) {
      previewContainer.innerHTML = "";
      const iframe = document.createElement("iframe");
      iframe.src = `${cert.pdf}#toolbar=0&navpanes=0&view=FitH`;
      iframe.title = `${cert.title} certificate preview`;
      iframe.className = "cert-preview__pdf";
      previewContainer.appendChild(iframe);
    } else {
      renderMissingCertMessage(previewContainer, cert.pdf);
    }
  });

  let lastTrigger = null;

  const openCertModal = async (certKey, trigger) => {
    const cert = CERTIFICATES[certKey];
    if (!cert) return;

    lastTrigger = trigger;
    issuerEl.textContent = cert.issuer;
    titleEl.textContent = cert.title;

    // Re-check only if not already verified available
    if (!cert.available) {
      cert.available = await checkFileExists(cert.pdf);
    }

    if (cert.available) {
      frameEl.innerHTML = "";
      const iframe = document.createElement("iframe");
      iframe.src = `${cert.pdf}#view=FitH`;
      iframe.title = `${cert.title} certificate`;
      iframe.className = "cert-modal__pdf";
      frameEl.appendChild(iframe);

      if (openLinkEl) {
        openLinkEl.setAttribute("href", cert.pdf);
        openLinkEl.hidden = false;
      }
    } else {
      renderMissingCertMessage(frameEl, cert.pdf);
      if (openLinkEl) {
        openLinkEl.hidden = true;
      }
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeCertModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  };

  document.querySelectorAll("[data-cert-preview]").forEach((button) => {
    button.addEventListener("click", () => {
      openCertModal(button.dataset.certPreview, button);
    });
  });

  closeBtn.addEventListener("click", closeCertModal);

  modal.querySelectorAll("[data-close-cert-modal='true']").forEach((el) => {
    el.addEventListener("click", closeCertModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeCertModal();
    }
  });
}
