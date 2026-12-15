const hexChars = "0123456789ABCDEF";

function getRandomColour() {
  let colour = "#";
  for (let i = 0; i < 6; i++) {
    colour += hexChars[Math.floor(Math.random() * 16)];
  }
  return colour;
}

console.log(getRandomColour());
console.log(getRandomColour());
console.log(getRandomColour());
