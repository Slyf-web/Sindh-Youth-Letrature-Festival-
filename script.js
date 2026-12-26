/* =====================================
   SINDH YOUTH LITERATURE FESTIVAL
   Main JavaScript
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // MOBILE MENU
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", function () {
            mainNav.classList.toggle("open");

            const isOpen = mainNav.classList.contains("open");
            menuToggle.setAttribute("aria-expanded", isOpen);
        });

        // Close menu after clicking a link
        mainNav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                mainNav.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });

    }


    // FOOTER YEAR
    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // LANGUAGE SELECTOR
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

        const navButton = navContainer.querySelector(".nav-button");

        if (navButton) {
            navContainer.insertBefore(languageSelect, navButton);
        } else {
            navContainer.appendChild(languageSelect);
        }

        // Load saved language
        const savedLanguage = localStorage.getItem("sylf_language") || "en";

        languageSelect.value = savedLanguage;
        setLanguage(savedLanguage);

        languageSelect.addEventListener("change", function () {
            setLanguage(this.value);
        });

    }


    // LANGUAGE FUNCTION
    function setLanguage(language) {

        document.documentElement.lang = language;

        if (language === "ur" || language === "sd") {
            document.documentElement.dir = "rtl";
            document.body.classList.add("rtl");
        } else {
            document.documentElement.dir = "ltr";
            document.body.classList.remove("rtl");
        }

        localStorage.setItem("sylf_language", language);

        // Update page elements that have translation attributes
        document.querySelectorAll("[data-en]").forEach(function (element) {

            const translatedText = element.getAttribute("data-" + language);

            if (translatedText) {
                element.textContent = translatedText;
            }

        });

    }


    // SMOOTH SCROLL
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (targetId && targetId.length > 1) {

                const target = document.querySelector(targetId);

                if (target) {
                    event.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }

            }

        });

    });


    // BACK TO TOP
    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        window.addEventListener("scroll", function () {
            backToTop.style.display =
                window.scrollY > 400 ? "block" : "none";
        });

        backToTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });

    }

});
