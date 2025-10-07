const radius = "15px";
const title = document.getElementById("title");
title.textContent = "Hello, DOM!";
title.style.color = "green";
title.style.textAlign = "center";
const slogan = document.getElementById("slogan");
slogan.textContent = "Я змінив цей елемент!!!!";
slogan.style.textAlign = "center";
const articleTitle = document.getElementById("article-title");
articleTitle.textContent = "New name";
const image = document.getElementById("image");
image.src = "./something.jpg";
image.style.width = "100%";
image.style.borderRadius = radius;
const footer = document.getElementById("footer");
footer.style.textAlign = "center";
footer.style.borderRadius = radius;
const year = document.getElementById("year");
year.textContent = "2025";
const main = document.getElementById("idMain");
main.style.borderRadius = radius;
const header = document.getElementById("idHeader");
header.style.borderRadius = radius;
articleTitle.addEventListener("click", () => {
  if (articleTitle.style.color === "green") {
    articleTitle.style.color = "black";
  } else {
    articleTitle.style.color = "green";
  }
});
let isSrc = true;
image.addEventListener("click", () => {
  if (isSrc) {
    image.src = "./something.jpg";
    isSrc = false;
  } else {
    image.src = "./something-word.webp";
    isSrc = true;
  }
});
