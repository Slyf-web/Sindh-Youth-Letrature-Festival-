/* =====================================
   SINDH YOUTH LITERATURE FESTIVAL
   Main Website JavaScript
===================================== */

document.addEventListener("DOMContentLoaded", function () {

  // ===================================
  // MOBILE NAVIGATION
  // ===================================

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", function () {

      const isOpen = mainNav.classList.toggle("active");

      menuToggle.setAttribute("aria-expanded", isOpen);

      menuToggle.innerHTML = isOpen ? "✕" : "☰";

    });

    mainNav.querySelectorAll("a").forEach(function (link) {

      link.addEventListener("click", function () {

        mainNav.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML = "☰";

      });

    });

    document.addEventListener("click", function (event) {

      if (
        !mainNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {

        mainNav.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML = "☰";

      }

    });

  }


  // ===================================
  // AUTOMATIC FOOTER YEAR
  // ===================================

  const yearElement = document.getElementById("currentYear");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  // ===================================
  // LANGUAGE SELECTOR
  // ===================================

  const navContainer = document.querySelector(".nav-container");

  if (navContainer && !document.getElementById("languageSelect")) {

    const languageSelect = document.createElement("select");

    languageSelect.id = "languageSelect";

    languageSelect.className = "language-select";

    languageSelect.setAttribute("aria-label", "Select Language");

    languageSelect.innerHTML = `
      <option value="en">English</option>
      <option value="ur">اردو</option>
      <option value="sd">سنڌي</option>
    `;

    navContainer.appendChild(languageSelect);

    let savedLanguage = "en";

    try {
      savedLanguage = localStorage.getItem("sylf_language") || "en";
    } catch (error) {
      savedLanguage = "en";
    }

    languageSelect.value = savedLanguage;

    setLanguage(savedLanguage);

    languageSelect.addEventListener("change", function () {

      setLanguage(this.value);

    });

  }


  // ===================================
  // LANGUAGE FUNCTION
  // ===================================

  function setLanguage(language) {

    const supportedLanguages = ["en", "ur", "sd"];

    if (!supportedLanguages.includes(language)) {
      language = "en";
    }

    document.documentElement.lang = language;

    const isRTL = language === "ur" || language === "sd";

    document.documentElement.dir = isRTL ? "rtl" : "ltr";

    document.body.classList.toggle("rtl", isRTL);

    try {
      localStorage.setItem("sylf_language", language);
    } catch (error) {
      console.warn("Language preference could not be saved.");
    }

    document.querySelectorAll("[data-en]").forEach(function (element) {

      const translatedText = element.getAttribute("data-" + language);

      if (translatedText !== null) {

        element.textContent = translatedText;

      }

    });

  }


  // ===================================
  // SMOOTH INTERNAL NAVIGATION
  // ===================================

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

      const targetId = this.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {

        event.preventDefault();

        target.scrollIntoView({

          behavior: reduceMotion.matches ? "auto" : "smooth",

          block: "start"

        });

      }

    });

  });


  // ===================================
  // BACK TO TOP BUTTON
  // ===================================

  const backToTop = document.getElementById("backToTop");

  if (backToTop) {

    function updateBackToTop() {

      backToTop.classList.toggle(
        "show",
        window.scrollY > 400
      );

    }

    window.addEventListener("scroll", updateBackToTop, {
      passive: true
    });

    updateBackToTop();

    backToTop.addEventListener("click", function () {

      window.scrollTo({

        top: 0,

        behavior: reduceMotion.matches ? "auto" : "smooth"

      });

    });

  }


  // ===================================
  // ACTIVE NAVIGATION LINK
  // ===================================

  const currentPage = window.location.pathname
    .split("/")
    .pop() || "index.html";

  document.querySelectorAll(".main-nav a").forEach(function (link) {

    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {

      link.classList.add("active");

    } else {

      link.classList.remove("active");

    }

  });


  // ===================================
  // IMAGE FALLBACK
  // ===================================

  document.querySelectorAll("img").forEach(function (img) {

    img.addEventListener("error", function () {

      this.style.backgroundColor = "#e9e3d8";

      this.style.minHeight = "100px";

      this.alt = "Image currently unavailable";

    });

  });


  // ===================================
  // WEBSITE INITIALIZED
  // ===================================

  console.log("SYLF Website Initialized Successfully");

});
