const vehicle = document.querySelector("#vehicle");
const btn1 = document.querySelector(".btn1");
const btn2 = document.querySelector(".btn2");
const btn3 = document.querySelector(".btn3");
const btn4 = document.querySelector(".btn4");
const btn5 = document.querySelector(".btn5");
const btn6 = document.querySelector(".btn6");
const btn7 = document.querySelector(".btn7");
const btn8 = document.querySelector(".btn8");
const btn9 = document.querySelector(".btn9");
const modelName = document.querySelector(".model-name");
// Button 1
btn1.addEventListener("click", function () {
    vehicle.src = "./obsidianBlack.jpg";
    modelName.textContent = "obisidan Black";
});
// Button 2
btn2.addEventListener("click", function () {
    vehicle.src = "./GraphiteGrey.jpg";
    modelName.textContent = "Graphite Grey";
});
// Button 3
btn3.addEventListener("click", function () {
    vehicle.src = "./SpectralBlue.jpg";
    modelName.textContent = "Spectral Blue";
});
// Button 4
btn4.addEventListener("click", function () {
    vehicle.src = "./Polar White.jpg";
    modelName.textContent = "Polar White";
});
// Button 5 
btn5.addEventListener("click", function () {
    vehicle.src = "./High Tech Silver.jpg";
    modelName.textContent = "High Tech Silver";
});
// Button 6
btn6.addEventListener("click", function () {
    vehicle.src = "./Selenite Grey.jpg";
    modelName.textContent = "Selenite Grey";
});
// Button 7
btn7.addEventListener("click", function () {
    vehicle.src = "./Hyacinth Red Metallic.jpg";
    modelName.textContent = "Hyacinth Red Metallic";
});
// Button 8
btn8.addEventListener("click", function () {
    vehicle.src = "./Mountain Grey Magno.jpg";
    modelName.textContent = "Mountain Grey Magno";
});
// Button 9
btn9.addEventListener("click", function () {
    vehicle.src = "./Manufaktur Selenite Grey Magno.jpg";
    modelName.textContent = "Manufaktur Selenite Grey Magno";
});
// obsidianBlack
// Graphite Grey
// Spectral Blue
// Polar White
// High Tech Silver
// Selenite Grey
// Hyacinth Red Metallic
// Mountain Grey Magno
// Manufaktur Selenite Grey Magno