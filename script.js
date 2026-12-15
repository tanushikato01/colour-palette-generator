const hexChars = "0123456789ABCDEF";
const colourBoxes = document.querySelectorAll(".colour");
const generateBtn = document.querySelector(".generate-btn");
console.log(colourBoxes);
console.log(generateBtn);

function getRandomColour() {
  let colour = "#";
  for (let i = 0; i < 6; i++) {
    colour += hexChars[Math.floor(Math.random() * 16)];
  }
  return colour;
}
