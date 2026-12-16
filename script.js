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
    if (box.classList.contains("locked")) return;
    const newColour = getRandomColour();
    box.style.backgroundColor = newColour;
    const textColour = getTextColour(newColour);
    box.style.color = textColour;
    box.querySelector("p").textContent = newColour;
    const ratio = getContrast(newColour, textColour);
    box.querySelector(".contrast").textContent =
      getRating(ratio) + " " + ratio.toFixed(1);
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
function getTextColour(hex) {
  const whiteContrast = getContrast(hex, "white");
  const blackContrast = getContrast(hex, "black");
  if (whiteContrast > blackContrast) {
    return "white";
  } else {
    return "black";
  }
}
const copyBtns = document.querySelectorAll(".copy-btn");
copyBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const p = btn.closest(".colour").querySelector("p");
    if (p.textContent === "Copied!") return;
    const hex = p.textContent;
    navigator.clipboard.writeText(hex);
    p.textContent = "Copied!";
    setTimeout(function () {
      p.textContent = hex;
    }, 1000);
  });
});

const lockBtns = document.querySelectorAll(".lock-btn");
lockBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    btn.closest(".colour").classList.toggle("locked");
  });
});
function toLinear(c) {
  if (c <= 0.03928) {
    return c / 12.92;
  } else {
    return Math.pow((c + 0.055) / 1.055, 2.4);
  }
}
function getLuminance(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}
function getContrast(bgHex, textColour) {
  const bg = getLuminance(bgHex);
  let text;
  if (textColour === "white") {
    text = 1;
  } else {
    text = 0;
  }
  const lighter = Math.max(bg, text);
  const darker = Math.min(bg, text);
  return (lighter + 0.05) / (darker + 0.05);
}
function getRating(ratio) {
  if (ratio >= 7) {
    return "AAA";
  } else if (ratio >= 4.5) {
    return "AA";
  } else {
    return "Fail";
  }
}
function getPaletteCSS() {
  let css = ":root {\n";
  colourBoxes.forEach(function (box, index) {
    const hex = box.querySelector("p").textContent;
    css += "  --colour-" + (index + 1) + ": " + hex + ";\n";
  });
  css += "}";
  return css;
}

const exportBtn = document.querySelector(".export-btn");
exportBtn.addEventListener("click", function () {
  navigator.clipboard.writeText(getPaletteCSS());
  exportBtn.textContent = "Copied!";
  setTimeout(function () {
    exportBtn.textContent = "Copy as CSS";
  }, 1000);
});
