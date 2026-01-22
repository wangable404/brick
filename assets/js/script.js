function getSlidesPerView() {
  return window.innerWidth < 500 ? 1 : "auto";
}
window.addEventListener("resize", function () {
  swiper.params.slidesPerView = getSlidesPerView();
  swiper.update();
});

const faqCards = document.querySelectorAll(".faq-card");

faqCards.forEach((card) => {
  const btn = card.querySelector(".faq-card__btn");
  const answer = card.querySelector(".faq-answer");

  btn.addEventListener("click", () => {
    if (card.classList.contains("active")) {

      answer.style.maxHeight = answer.scrollHeight + "px";
      requestAnimationFrame(() => {
        answer.style.maxHeight = "0"; 
      });
      card.classList.remove("active");
    } else {
      answer.style.maxHeight = answer.scrollHeight + "px";
      card.classList.add("active");
    }
  });
});

const burgerMenu = document.querySelector(".burger-menu");
const navbarMobile = document.querySelector(".navbar-mobile");
const modal = document.querySelector(".modal");

const calculator = document.querySelector("#calculator");
const contact = document.querySelector("#contact");

burgerMenu.addEventListener("click", () => {
  navbarMobile.classList.toggle("active");
});

document.addEventListener("click", (e) => {
  const calculatorBtn = e.target.closest(".calculator-btn");
  const contactBtn = e.target.closest(".contact-btn");
  const closeBtn = e.target.closest(".close-icon");


  if (calculatorBtn) {
    openModal(calculator);
  }

  if (contactBtn) {
    openModal(contact);
  }

  if (closeBtn) {
    closeModal();
  }
});

function openModal(target) {
  modal.classList.add("active");

  hideAllModals();
  target.classList.add("active");
}

function closeModal() {
  modal.classList.remove("active");
  navbarMobile.classList.remove("active");
  hideAllModals();
}

function hideAllModals() {
  calculator.classList.remove("active");
  contact.classList.remove("active");
}

var swiper = new Swiper(".application-swiper", {
  slidesPerView: 1.2,
  spaceBetween: 5,
});
var swiper = new Swiper(".projects-swiper", {
  slidesPerView: getSlidesPerView(),
  spaceBetween: 10,
});