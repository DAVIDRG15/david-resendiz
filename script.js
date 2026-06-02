const header = document.querySelector("[data-header]");
const modal = document.querySelector("[data-image-modal]");
const modalImage = document.querySelector("[data-modal-image]");
const modalTitle = document.querySelector("#image-modal-title");

const syncHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 16);
};

window.addEventListener("scroll", syncHeader, { passive: true });
syncHeader();

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const closeModal = () => {
  if (!modal) return;

  modal.hidden = true;
  document.body.style.overflow = "";
  modalImage.removeAttribute("src");
  modalImage.removeAttribute("alt");
};

document.querySelectorAll("[data-full-image]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const image = trigger.dataset.fullImage;
    const title = trigger.dataset.fullTitle || "Vista completa";

    modalImage.src = image;
    modalImage.alt = `Captura completa de ${title}`;
    modalTitle.textContent = title;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  });
});

document.querySelectorAll("[data-modal-close]").forEach((trigger) => {
  trigger.addEventListener("click", closeModal);
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal && !modal.hidden) {
    closeModal();
  }
});
