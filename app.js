/* ==========================================
   DIGITAL SEVA HUB
   MAIN JAVASCRIPT FILE
   Version: 1.0
========================================== */

"use strict";

/* 1. Website Settings */

const DSH_CONFIG = {
  name: "DIGITAL SEVA HUB",
  whatsapp: "918770024568",
  location: "Betul, Madhya Pradesh",
  currency: "INR",
  language: "hi"
};

/* 2. Common Website Functions */

document.addEventListener("DOMContentLoaded", function () {

  // Automatically update copyright year
  document.querySelectorAll("#year, .current-year")
    .forEach(function (element) {
      element.textContent = new Date().getFullYear();
    });

  // Highlight current page in navigation
  const currentPage = window.location.pathname
    .split("/")
    .pop() || "index.html";

  document.querySelectorAll("nav a").forEach(function (link) {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  // Add common WhatsApp button where needed
  setupWhatsAppButtons();

  // Mobile menu setup
  setupMobileMenu();

  // Form submission protection
  setupFormProtection();

});

/* 3. WhatsApp Functions */

function getWhatsAppLink(message) {
  const text = encodeURIComponent(
    message || "Namaste DIGITAL SEVA HUB, mujhe jankari chahiye."
  );

  return "https://wa.me/" +
    DSH_CONFIG.whatsapp +
    "?text=" + text;
}

function openWhatsApp(message) {
  const url = getWhatsAppLink(message);
  window.open(url, "_blank", "noopener");
}

function setupWhatsAppButtons() {

  document.querySelectorAll("[data-whatsapp]").forEach(function (button) {

    button.addEventListener("click", function (event) {
      event.preventDefault();

      const message =
        button.getAttribute("data-whatsapp") ||
        "Namaste DIGITAL SEVA HUB, mujhe aapki service chahiye.";

      openWhatsApp(message);
    });

  });

}

/* 4. Mobile Menu */

function setupMobileMenu() {

  const menuButton = document.getElementById("menuToggle");
  const navigation = document.querySelector("nav");

  if (!menuButton || !navigation) {
    return;
  }

  menuButton.addEventListener("click", function () {

    const isOpen = navigation.classList.toggle("menu-open");

    menuButton.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

  });

}

/* 5. Form Validation */

function validateMobileNumber(number) {
  return /^[6-9][0-9]{9}$/.test(
    String(number).trim()
  );
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    String(email).trim()
  );
}

/* 6. Prevent Accidental Form Submission */

function setupFormProtection() {

  document.querySelectorAll("form[data-demo-form]")
    .forEach(function (form) {

      form.addEventListener("submit", function (event) {

        event.preventDefault();

        alert(
          "यह फॉर्म अभी Demo Mode में है। " +
          "वास्तविक आवेदन सेव करने के लिए Database कनेक्शन जरूरी है।"
        );

      });

    });

}

/* 7. Website Notification */

function showNotification(message, type) {

  const notification = document.createElement("div");

  notification.textContent = message;

  notification.style.position = "fixed";
  notification.style.top = "15px";
  notification.style.right = "15px";
  notification.style.left = "15px";
  notification.style.maxWidth = "500px";
  notification.style.margin = "auto";
  notification.style.padding = "14px";
  notification.style.borderRadius = "8px";
  notification.style.zIndex = "99999";
  notification.style.boxShadow = "0 4px 15px #00000025";
  notification.style.background =
    type === "success" ? "#168447" : "#0B2850";
  notification.style.color = "#FFFFFF";
  notification.style.textAlign = "center";

  document.body.appendChild(notification);

  setTimeout(function () {
    notification.remove();
  }, 3500);

}

/* 8. Copy Text Function */

function copyText(text) {

  if (navigator.clipboard && window.isSecureContext) {

    navigator.clipboard.writeText(text)
      .then(function () {
        showNotification("टेक्स्ट कॉपी हो गया!", "success");
      })
      .catch(function () {
        showNotification("कॉपी नहीं हो पाया। कृपया दोबारा प्रयास करें।");
      });

  } else {

    showNotification("इस ब्राउज़र में कॉपी सुविधा उपलब्ध नहीं है।");

  }

}

/* 9. Tracking ID Generator - Demo Only */

function generateDemoTrackingId() {

  const year = new Date().getFullYear();

  const randomNumber = Math.floor(
    10000 + Math.random() * 90000
  );

  return "DSH-" + year + "-" + randomNumber;

}

/*
  IMPORTANT:
  यह केवल Demo Tracking ID बनाता है।
  असली ID Database में सुरक्षित रूप से
  सेव और यूनिक बनानी होगी।
*/

/* 10. Date Formatter */

function formatDate(date) {

  const selectedDate = new Date(date);

  if (Number.isNaN(selectedDate.getTime())) {
    return "";
  }

  return selectedDate.toLocaleDateString("hi-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });

}

/* 11. Logout Confirmation - Demo */

function confirmLogout() {

  const confirmed = confirm(
    "क्या आप लॉगआउट करना चाहते हैं?"
  );

  if (confirmed) {
    window.location.href = "login.html";
  }

}

/* 12. Search Helper */

function searchCards(inputId, cardSelector) {

  const searchInput = document.getElementById(inputId);

  if (!searchInput) {
    return;
  }

  searchInput.addEventListener("input", function () {

    const searchText = this.value.toLowerCase().trim();

    document.querySelectorAll(cardSelector)
      .forEach(function (card) {

        const match = card.textContent
          .toLowerCase()
          .includes(searchText);

        card.style.display = match ? "" : "none";

      });

  });

}

/* 13. Export Common Functions */

window.DSH = {
  config: DSH_CONFIG,
  getWhatsAppLink: getWhatsAppLink,
  openWhatsApp: openWhatsApp,
  validateMobileNumber: validateMobileNumber,
  validateEmail: validateEmail,
  showNotification: showNotification,
  copyText: copyText,
  generateDemoTrackingId: generateDemoTrackingId,
  formatDate: formatDate,
  confirmLogout: confirmLogout,
  searchCards: searchCards
};

/* DIGITAL SEVA HUB - END */
