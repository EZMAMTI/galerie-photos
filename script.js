function upDate(previewPic) {
  console.log("Événement de survol déclenché");
  console.log("Alt : " + previewPic.alt);
  console.log("Source : " + previewPic.src);

  const zone = document.getElementById("image");
  zone.textContent = previewPic.alt;
  zone.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
  const zone = document.getElementById("image");
  zone.style.backgroundImage = "url('')";
  zone.textContent = "Hover over an image below to display here.";
}