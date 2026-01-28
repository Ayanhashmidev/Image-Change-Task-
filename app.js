let images = [
  "https://universalmotorstorage.blob.core.windows.net/umimages/bfe1d626-63f6-4437-b418-4f94333ca030-WhatsApp%20Image%202025-10-07%20at%2012.17.24%20PM%20%282%29.jpeg",
  "https://akm-img-a-in.tosshub.com/indiatoday/images/story/201910/G_350_d.jpeg?size=1200:675",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7TdISbj-0URcQ09GRjcXkwzHGLF9xxqJPKg&s"
];

let index = 0;
let img = document.getElementById("bg-img");
let btn = document.getElementById("btn");

btn.addEventListener("click", () => {
  index++;

  if (index >= images.length) {
    index = 0;
  }

  img.src = images[index];
});
