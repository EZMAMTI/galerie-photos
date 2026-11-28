const texteInitial = "Survolez une image ou sélectionnez-la au clavier.";

// Au chargement : rendre chaque image accessible au clavier
function ajouterTabindex() {
  console.log("Page chargée");
  const images = document.querySelectorAll(".preview");

  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}

// Survol ou focus
function upDate(previewPic) {
  console.log("Image active : " + previewPic.alt);
  const zone = document.getElementById("image");
  zone.textContent = previewPic.alt;
  zone.style.backgroundImage = "url('" + previewPic.src + "')";
}

// Départ de la souris ou perte du focus
function unDo() {
  const zone = document.getElementById("image");
  zone.style.backgroundImage = "url('')";
  zone.textContent = texteInitial;
}