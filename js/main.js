const header = document.querySelector(".header");
const gnb = document.querySelector(".gnb");

// let myAge = 30;
// myAge = 32;
// const myGender = "male";
// myGender = "female";

//call back function

//headerActive();
gnb.addEventListener("mouseenter", () => {
  header.classList.add("active");
});

gnb.addEventListener("mouseleave", () => {
  header.classList.remove("active");
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 0) {
    header.classList.add("on");
  } else {
    header.classList.remove("on");
  }
});
const btnLanguage = document.querySelector(".btn-language");
const language = document.querySelector(".language");

btnLanguage.addEventListener("click", () => {
  language.classList.toggle("on");
});

// for (let i = 0; i < 3; i++) {
//   console.log(i);
//   videos[i].addEventListener("mouseenter", () => {
//     videos[i].play();
//   });
//   videos[i].addEventListener("mouseleave", () => {
//     videos[i].pause();
//   });
// }

// videos[0].addEventListener("mouseenter", () => {
//   videos[0].play();
// });
// videos[1].addEventListener("mouseenter", () => {
//   videos[1].play();
// });
// videos[2].addEventListener("mouseenter", () => {
//   videos[2].play();
// });
// videos[0].addEventListener("mouseleave", () => {
//   videos[0].pause();
// });
// videos[1].addEventListener("mouseleave", () => {
//   videos[1].pause();
// });
// videos[2].addEventListener("mouseleave", () => {
//   videos[2].pause();
// });
