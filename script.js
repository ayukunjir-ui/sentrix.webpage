/* ==============================
   SENTRIX — JAVASCRIPT
================================ */

document.addEventListener("DOMContentLoaded", () => {

  // MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", event => {
      if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }


  // FAQ ACCORDION
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

      const isOpen = item.classList.contains("active");

      faqItems.forEach(otherItem => {
        otherItem.classList.remove("active");

        otherItem
          .querySelector(".faq-question")
          .setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("active");
        question.setAttribute("aria-expanded", "true");
      }

    });

  });


  // CURRENT YEAR
  const yearElement = document.getElementById("currentYear");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  // SENTRIX APP LINKS
  const appUrl = window.SENTRIX_APP_URL;

  const scannerButtons = [
    document.getElementById("scannerButton"),
    document.getElementById("finalScannerButton")
  ];

  const isConfigured =
    typeof appUrl === "string" &&
    /^https?:\/\//i.test(appUrl) &&
    !appUrl.includes("YOUR-RENDER-APP-URL");

  scannerButtons.forEach(button => {

    if (!button) return;

    if (isConfigured) {
      button.href = appUrl;
      button.target = "_blank";
      button.rel = "noopener noreferrer";
    } else {
      button.href = "#";
      button.addEventListener("click", event => {
        event.preventDefault();
        alert("The Sentrix app URL has not been configured yet.");
      });
    }

  });

});
