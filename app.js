const whatsappNumber = "243990307881";
const contactForm = document.querySelector("#contact-form");
const departmentSelect = document.querySelector("#department");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

document.querySelector("#year").textContent = new Date().getFullYear();

document.querySelectorAll("[data-department]").forEach((link) => {
  link.addEventListener("click", () => {
    departmentSelect.value = link.dataset.department;
  });
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Ouvrir le menu" : "Fermer le menu");
  mainNav.classList.toggle("is-open", !isOpen);
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);
  const message = [
    "Bonjour CNTIDI,",
    "",
    `Je m'appelle ${formData.get("name")}.`,
    `Je souhaite vous contacter au sujet de : ${formData.get("department")}.`,
    "",
    String(formData.get("message"))
  ].join("\n");

  window.location.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
});
