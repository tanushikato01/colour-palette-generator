const hexChars = "0123456789ABCDEF";
const colourBoxes = document.querySelectorAll(".colour");
const generateBtn = document.querySelector(".generate-btn");
function getRandomColour() {
  let colour = "#";
  for (let i = 0; i < 6; i++) {
    colour += hexChars[Math.floor(Math.random() * 16)];
  }
  return colour;
}

function generatePalette() {
  colourBoxes.forEach(function (box) {
    const newColour = getRandomColour();
    box.style.backgroundColor = newColour;
    box.querySelector("p").textContent = newColour;
  });
}
generatePalette();
