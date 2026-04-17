function enterSite() {
  document.getElementById("intro").style.display = "none";
  document.getElementById("main").classList.remove("hidden");
}

// contador de dias
const start = new Date("2025-09-17");
const today = new Date("2026-04-18");
const diff = Math.floor((today - start) / (1000 * 60 * 60 * 24));
document.getElementById("days").innerText = diff;

// trocar álbum
const cover = document.getElementById("cover");
const title = document.getElementById("title");
const bg = document.getElementById("bg");

const albums = [
  {img: "img1.jpg", title: "Nosso Começo"},
  {img: "img2.jpg", title: "Momentos Juntos"},
  {img: "img3.jpg", title: "Amor Verdadeiro"},
  {img: "img4.jpg", title: "Para Sempre Nós"}
];

function selectAlbum(i) {
  cover.src = albums[i].img;
  title.innerText = albums[i].title;
  bg.style.backgroundImage = `url(${albums[i].img})`;
}