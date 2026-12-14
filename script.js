const hexChars = "0123456789ABCDEF";
let colour = "#";

for (let i = 0; i < 6; i++) {
  colour += hexChars[Math.floor(Math.random() * 16)];
}
console.log(colour);
