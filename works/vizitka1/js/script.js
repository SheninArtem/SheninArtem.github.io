
setTimeout(() => {
  const tl = gsap.timeline();
  tl.from(".hero__btn", {duration:1, y: 70, opacity: 0, delay: 0});
  tl.from(".hero__title", {duration:1.3, y: 100, opacity: 0, delay: -1});
  tl.from(".hero__descr", {duration:1, opacity: 0, delay: -0.3});
  tl.from(".img1", {duration:1, opacity: 0, scale: 0.9, delay: -0.8});
  tl.from(".img2", {duration:0.8, opacity: 0, scale: 0.9, delay: -0.6});
  tl.from(".img3", {duration:0.8, opacity: 0, scale: 0.9, delay: -0.4});
}, 0)

var play = document.querySelector(".burger");
var pause = document.querySelector(".close");
var menu = document.querySelector(".menu")

const tlburger = gsap.timeline({paused: true});
tlburger.from(".menu", {duration:1, y:50 ,opacity: 0, delay: 0});
tlburger.from(".menu__top", {duration:1 ,y:-50, opacity:0, delay: -0.6});

tlburger.from(".spec-cont", {duration:0.5, opacity:0, delay: -0.3});

tlburger.from(".menu__container", {duration:0.5, y:50, opacity:0, delay: -0.3});
tlburger.from(".social", {duration:0.8, y:50, opacity:0, delay: -0.1});
tlburger.from(".menu__right", {duration:0.8, y:50, opacity:0, delay: -0.7});
tlburger.from(".sub-menu", {duration:0.8, y:50, opacity:0, delay: -1.3});


play.onclick = function() {
  tlburger.play();
  menu.style.display = "block";
  menu.style.opacity = "0";
}

pause.onclick = function() {
  tlburger.reverse();
  setTimeout(() => {
    menu.style.display = "none";
  }, 2000)
}
