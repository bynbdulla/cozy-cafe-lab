const titleEl = document.querySelector("#main-title");
const btn = document.querySelector("#bg-color-btn");
const bodyEl = document.querySelector("body");
const pEl = document.querySelector("p");
const highlightEl = document.querySelectorAll(".highlight-title");
const menuIt = document.querySelector("#past-menu-items");
const liEl = document.createElement("li");
const cafeSp = document.querySelector("#cafe-specialties");
const liIt = document.createElement("li");
const blogsEl = document.querySelector("#blogs");
const divEl = document.createElement("div");
const newH3 = document.createElement("h3");
const pgEl = document.createElement("p");

titleEl.textContent = "Welcome to the Cozy Cafe";
titleEl.style.textAlign = "center";
pEl.textContent = "Life happens, coffee helps.";

btn.addEventListener("click", function () {
  bodyEl.style.backgroundColor = "lightsteelblue";
});

highlightEl.forEach(function (item) {
  item.style.fontStyle = "italic";
});

menuIt.append(liEl);
liEl.textContent = "Rose Cake";

cafeSp.append(liIt);
liIt.textContent = "Chai latte";

newH3.textContent = "Karak Tea Tasting Event";
pgEl.textContent = "take a look";

divEl.append(newH3, pgEl);
blogsEl.append(divEl);

divEl.classList.add = "blog-post";
