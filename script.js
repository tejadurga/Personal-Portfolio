// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}

// Close menu on link click
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    if (navLinks) navLinks.classList.remove("show");
  });
});

// Dynamic year in footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Scroll down indicator
const scrollIndicator = document.querySelector(".scroll-indicator");
if (scrollIndicator) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      scrollIndicator.classList.add("hidden");
    } else {
      scrollIndicator.classList.remove("hidden");
    }
  });
}

// Wait for EmailJS to load
document.addEventListener("DOMContentLoaded", function () {
  console.log("Initializing EmailJS...");
  
  // EmailJS Configuration
  if (typeof emailjs !== 'undefined') {
    emailjs.init("sSOnXEbYMtMI68pxh"); // Public Key
    console.log("EmailJS initialized successfully");
  } else {
    console.error("EmailJS library not loaded!");
  }

  // Contact Form Submission
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    console.log("Contact form found");
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      console.log("Form submitted");
      
      const button = contactForm.querySelector("button");
      const originalText = button.textContent;
      button.textContent = "Sending...";
      button.disabled = true;

      try {
        console.log("Sending email...");
        const response = await emailjs.sendForm(
          "service_qy6pvu6", // Service ID
          "template_7jdzo2n", // Template ID
          contactForm
        );
        
        console.log("Email sent successfully:", response);
        alert("✅ Message sent successfully! I'll reply soon.");
        contactForm.reset();
      } catch (error) {
        console.error("EmailJS Error:", error);
        alert("❌ Failed to send message. Error: " + error.text);
      } finally {
        button.textContent = originalText;
        button.disabled = false;
      }
    });
  } else {
    console.error("Contact form not found");
  }
});