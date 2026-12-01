"use strict";

const contactForm = document.querySelector("#contactForm");

if (contactForm instanceof HTMLFormElement) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const product = String(formData.get("product") || "").trim();
    const packageName = String(formData.get("package") || "");
    const subject = encodeURIComponent(`Product video enquiry — ${name}`);
    const body = encodeURIComponent(
      `Hello Rewof AI Product Studio,\n\nName / brand: ${name}\nEmail: ${email}\nProduct: ${product}\nPackage: ${packageName}\n\nPlease contact me about next steps.`
    );

    window.location.href = `mailto:rewof.business@gmail.com?subject=${subject}&body=${body}`;
  });
}
