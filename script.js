const hexChars = "0123456789ABCDEF";
const colourBoxes = document.querySelectorAll(".colour");
const generateBtn = document.querySelector(".generate-btn");
function getRandomColour() {
  // FUNCTION TO RUN AND GENERATE 6 NUMBERS
  let colour = "#";
  for (let i = 0; i < 6; i++) {
    colour += hexChars[Math.floor(Math.random() * 16)]; // LOOP TO GENERATE 6 random characters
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
generatePalette(); // FUNCTION forEach to generate random colour for each box and hex/text that matches the colour

generateBtn.addEventListener("click", generatePalette);

document.addEventListener("keydown", function (event) {
  if (event.code === "Space") {
    event.preventDefault();
    generatePalette();
  }
});
