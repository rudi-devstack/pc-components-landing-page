const header = document.getElementById("header");
const nav = document.getElementById("nav");
const navs = document.querySelectorAll(".nav");
const menu = document.getElementById("menu");
const logo = document.getElementById("logo");

window.addEventListener("scroll", function () {
  if (window.pageYOffset > header.offsetTop) {
    header.classList.add("navbar-fixed");
  } else {
    header.classList.remove("navbar-fixed");
  }
});

menu.addEventListener("click", (e) => {
  nav.classList.toggle("nav-active");
  e.preventDefault();
});

navs.forEach((nav) => {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 680) {
      logo.classList.add("text-slate-900");
      nav.classList.add("nav-scrolled");
      menu.classList.add("text-slate-900");
    } else {
      logo.classList.remove("text-slate-900");
      nav.classList.remove("nav-scrolled");
      menu.classList.remove("text-slate-900");
    }
  });
});
