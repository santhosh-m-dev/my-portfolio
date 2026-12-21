
/* ============================================================
   SANTHOSH PORTFOLIO — script.js
   Clean, beginner-friendly vanilla JavaScript
============================================================ */

document.addEventListener("DOMContentLoaded", () => {

  /* ----------------------------------------------------------
     1. AUTO-UPDATE COPYRIGHT YEAR
  ---------------------------------------------------------- */

  const yearEl = document.getElementById("current-year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }


  /* ----------------------------------------------------------
     2. MOBILE NAVIGATION MENU TOGGLE
  ---------------------------------------------------------- */

  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  function setMenuOpen(isOpen) {
    if (!menuToggle || !mainNav) return;

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    mainNav.classList.toggle("is-open", isOpen);
  }

  if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {
      const isExpanded =
        menuToggle.getAttribute("aria-expanded") === "true";

      setMenuOpen(!isExpanded);
    });

    // Close menu when a navigation link is clicked
    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    // Close menu using Escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    });
  }


  /* ----------------------------------------------------------
     3. ACTIVE NAVIGATION LINK ON SCROLL
  ---------------------------------------------------------- */

  const sections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window && sections.length > 0) {

    const navObserver = new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const id = entry.target.getAttribute("id");

          navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === `#${id}`;

            link.classList.toggle("active", matches);
          });
        });

      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => navObserver.observe(section));
  }


  /* ----------------------------------------------------------
     4. SCROLL REVEAL ANIMATIONS
  ---------------------------------------------------------- */

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && revealElements.length > 0) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }

        });

      },
      { threshold: 0.12 }
    );

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });

  } else {

    // Show everything if IntersectionObserver is unavailable
    revealElements.forEach((element) => {
      element.classList.add("is-visible");
    });

  }


  /* ----------------------------------------------------------
     5. IMAGE FALLBACK HANDLER
  ---------------------------------------------------------- */

  const images = document.querySelectorAll(".media-img");

  images.forEach((img) => {

    const parentFrame = img.closest(
      ".media-frame, .featured-project-media"
    );

    const markBroken = () => {
      if (parentFrame) {
        parentFrame.classList.add("is-broken");
      }
    };

    img.addEventListener("error", markBroken);

    // Check if the image has already failed
    if (img.complete && img.naturalWidth === 0) {
      markBroken();
    }

  });


  /* ----------------------------------------------------------
     6. SKILLS CATEGORY FILTER
  ---------------------------------------------------------- */

  const filterButtons = document.querySelectorAll(".filter-btn");
  const skillCards = document.querySelectorAll(".skill-card");

  filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

      const selectedFilter = button.getAttribute("data-filter");

      // Update active filter button
      filterButtons.forEach((btn) => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      // Show or hide skill cards
      skillCards.forEach((card) => {

        const category = card.getAttribute("data-category");

        const shouldShow =
          selectedFilter === "all" ||
          category === selectedFilter;

        card.classList.toggle("is-hidden", !shouldShow);

      });

    });

  });


  /* ----------------------------------------------------------
     7. PROJECT DETAILS MODAL
  ---------------------------------------------------------- */

  const projectsData = {

    // PROJECT 1: CARTONTRACK
    cartontrack: {

      meta: "Final Year Project · Computer Vision · Python · YOLO",

      title:
        "CartonTrack — Vision-Based Automated Carton Counting During Manual Handling Using YOLO",

      description:
        "CartonTrack is a computer vision-based project designed to automate cardboard carton counting during manual handling operations. YOLO11n is being used for carton detection, with initial model training and testing performed using Google Colab and a cardboard-box dataset. The project aims to reduce manual counting errors in warehouse and logistics environments.",

      highlights: [
        "YOLO11n-based carton detection using Python",
        "Initial model training and testing using Google Colab",
        "Focus on manual carton handling scenarios",
        "Smart occlusion-based counting for partially hidden cartons (planned)",
        "Cross-camera tracking to prevent duplicate counting (planned)",
        "Inward and outward carton movement recording (planned)"
      ]

    },


    // PROJECT 2: PCB DESIGN INTERNSHIP
    pcb: {

      meta: "Internship · Hardware · KiCad PCB Design",

      title: "PCB Design Internship – Svasti Vector Solutions",

      description:
        "Gained practical exposure to Printed Circuit Board design at Svasti Vector Solutions Pvt. Ltd. Worked on schematic creation, component footprints, PCB layout and routing using KiCad, along with design checks and manufacturing file preparation.",

      highlights: [
        "Schematic creation and circuit design",
        "Component footprint creation and assignment",
        "PCB component placement and trace routing using KiCad",
        "Electrical Rule Check (ERC) and Design Rule Check (DRC)",
        "Gerber file generation and soldering practice"
      ]

    },


    // PROJECT 3: PERSONAL PORTFOLIO WEBSITE
    portfolio: {

      meta: "Web Development · HTML · CSS · Vanilla JavaScript",

      title: "Personal Portfolio Website",

      description:
        "A responsive dark-navy portfolio built using only HTML, CSS, and vanilla JavaScript—no paid tools or external UI frameworks—to present my academic profile, project work, and engineering interests clearly.",

      highlights: [
        "Semantic HTML5 structure with accessible navigation and modal dialog",
        "Responsive layout using CSS Grid, Flexbox, and reusable CSS variables",
        "Interactive skills filter, scroll animations, and contact form validation"
      ]

    }

  };


  /* ----------------------------------------------------------
     PROJECT MODAL ELEMENTS
  ---------------------------------------------------------- */

  const modal = document.getElementById("project-modal");
  const modalMeta = document.getElementById("modal-meta");
  const modalTitle = document.getElementById("modal-title");
  const modalDescription = document.getElementById("modal-description");
  const modalHighlights = document.getElementById("modal-highlights");

  const modalCloseBtn = document.getElementById("modal-close");
  const modalDismissBtn = document.getElementById("modal-dismiss-btn");
  const modalContactBtn = document.getElementById("modal-contact-btn");

  const openModalButtons = document.querySelectorAll(".open-modal-btn");

  let lastFocusedElement = null;


  /* ----------------------------------------------------------
     OPEN PROJECT MODAL
  ---------------------------------------------------------- */

  function openProjectModal(projectKey) {

    const project = projectsData[projectKey];

    if (
      !project ||
      !modal ||
      !modalMeta ||
      !modalTitle ||
      !modalDescription ||
      !modalHighlights
    ) {
      return;
    }

    lastFocusedElement = document.activeElement;

    modalMeta.textContent = project.meta;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;

    // Clear previous project highlights
    modalHighlights.textContent = "";

    // Add new project highlights
    project.highlights.forEach((item) => {

      const li = document.createElement("li");

      li.textContent = item;

      modalHighlights.appendChild(li);

    });

    modal.hidden = false;

    document.body.style.overflow = "hidden";

    if (modalCloseBtn) {
      modalCloseBtn.focus();
    }

  }


  /* ----------------------------------------------------------
     CLOSE PROJECT MODAL
  ---------------------------------------------------------- */

  function closeProjectModal() {

    if (!modal || modal.hidden) return;

    modal.hidden = true;

    document.body.style.overflow = "";

    if (
      lastFocusedElement &&
      typeof lastFocusedElement.focus === "function"
    ) {
      lastFocusedElement.focus();
    }

  }


  /* ----------------------------------------------------------
     PROJECT BUTTON CLICK EVENTS
  ---------------------------------------------------------- */

  openModalButtons.forEach((button) => {

    button.addEventListener("click", () => {

      const projectKey = button.getAttribute("data-project");

      openProjectModal(projectKey);

    });

  });


  /* ----------------------------------------------------------
     MODAL CLOSE BUTTONS
  ---------------------------------------------------------- */

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeProjectModal);
  }

  if (modalDismissBtn) {
    modalDismissBtn.addEventListener("click", closeProjectModal);
  }

  if (modalContactBtn) {
    modalContactBtn.addEventListener("click", closeProjectModal);
  }


  /* ----------------------------------------------------------
     CLOSE MODAL WHEN CLICKING OUTSIDE THE PANEL
  ---------------------------------------------------------- */

  if (modal) {

    modal.addEventListener("click", (event) => {

      if (event.target === modal) {
        closeProjectModal();
      }

    });

    // Close modal using Escape key
    document.addEventListener("keydown", (event) => {

      if (event.key === "Escape" && !modal.hidden) {
        closeProjectModal();
      }

    });

  }


  /* ----------------------------------------------------------
     8. COPY EMAIL BUTTON
  ---------------------------------------------------------- */

  const copyEmailBtn = document.getElementById("copy-email-btn");
  const emailText = document.getElementById("email-text");

  if (copyEmailBtn && emailText) {

    copyEmailBtn.addEventListener("click", async () => {

      const value = emailText.textContent.trim();

      try {

        await navigator.clipboard.writeText(value);

        copyEmailBtn.textContent = "Copied";

        setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
        }, 1800);

      } catch {

        // Fallback if clipboard permission is blocked
        copyEmailBtn.textContent = "Select email";

        setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
        }, 1800);

      }

    });

  }


  /* ----------------------------------------------------------
     9. CONTACT FORM VALIDATION
     Note: This is a frontend demo, not an email-sending service.
  ---------------------------------------------------------- */

  const contactForm = document.getElementById("contact-form");

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const messageError = document.getElementById("message-error");

  const formStatus = document.getElementById("form-status");


  // Clear validation messages
  function clearErrors() {

    if (nameError) nameError.textContent = "";
    if (emailError) emailError.textContent = "";
    if (messageError) messageError.textContent = "";
    if (formStatus) formStatus.textContent = "";

  }


  // Validate email format
  function isValidEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  }


  /* ----------------------------------------------------------
     CONTACT FORM SUBMIT EVENT
  ---------------------------------------------------------- */

  if (
    contactForm &&
    nameInput &&
    emailInput &&
    messageInput &&
    nameError &&
    emailError &&
    messageError &&
    formStatus
  ) {

    contactForm.addEventListener("submit", (event) => {

      event.preventDefault();

      clearErrors();

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const messageVal = messageInput.value.trim();

      let hasError = false;


      // Name validation
      if (nameVal.length < 2) {

        nameError.textContent = "Please enter your name.";

        hasError = true;

      }


      // Email validation
      if (!isValidEmail(emailVal)) {

        emailError.textContent =
          "Please enter a valid email address.";

        hasError = true;

      }


      // Message validation
      if (messageVal.length < 10) {

        messageError.textContent =
          "Please write a short message (at least 10 characters).";

        hasError = true;

      }


      // Stop if validation fails
      if (hasError) return;


      // Show success message
      formStatus.textContent =
        `Thank you, ${nameVal}! Your message passed validation (demo form — connect a backend or form service to send emails).`;

      contactForm.reset();

    });

  }

});
