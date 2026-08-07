let changeButton = document.getElementById("change-btn");
let copyButton = document.getElementById("copy-btn");
let colorName = document.getElementById("color-name");
let message = document.getElementById("message");

const colors = [
    "#FF5733",
    "#33FF57",
    "#3357FF",
    "#F1C40F",
    "#8E44AD",
    "#E74C3C",
    "#1ABC9C",
    "#2ECC71",
    "#3498DB",
    "#9B59B6",
    "#34495E",
    "#F39C12",
    "#D35400",
    "#7F8C8D",
    "#BDC3C7"
];

let currentColor = "white";

changeButton.addEventListener("click", function () {
    console.log("Button clicked!");
    let randomColor = colors[Math.floor(Math.random() * colors.length)];
    currentColor = randomColor;
    document.body.style.background = randomColor;
    colorName.textContent = `Background Color: ${randomColor}`;
});

copyButton.addEventListener("click", function () {

     navigator.clipboard.writeText(currentColor);

    message.textContent = "✅ Copied!";
    message.style.opacity = "1";

    setTimeout(function () {
        message.style.opacity = "0";
        message.textContent = "";
    }, 2000);
});