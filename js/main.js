
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}

const footer = document.getElementById("footer");

if (footer) {
  footer.innerHTML = `
    <p>© ${new Date().getFullYear()} Tap Academy. All rights reserved.</p>
    <p>Learn. Grow. Succeed.</p>
  `;
}

// Contact form handling
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) {
      return;
    }

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const course = document.getElementById("course").value;
    const message = document.getElementById("message").value.trim();

    const subject = encodeURIComponent("Course Enquiry");
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nCourse: ${course}\nMessage: ${message}`
    );

    // Replace this placeholder with a verified contact email.
    const recipient = "hello@tapacademy.example";

    document.getElementById("formMessage").textContent =
      "Opening your email application to prepare the enquiry.";

    window.location.href =
      `mailto:${recipient}?subject=${subject}&body=${body}`;
  });
}
