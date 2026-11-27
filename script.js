let changeButton = document.getElementById("change-btn");
let copyButton = document.getElementById("copy-btn");
let message = document.getElementById("message");
let colorPicker = document.getElementById("color-picker");
let colorValue = document.getElementById("color-value");
let currentColor = colorPicker.value;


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

let index = 0;

colorPicker.addEventListener("change", function () {
    let selectedColor = colorPicker.value;

    let selectedIndex = colors.indexOf(selectedColor);
    if (selectedIndex !== -1) {
        index = selectedIndex;
    }
    currentColor = selectedColor;
    document.body.style.background = selectedColor;
    colorValue.textContent = selectedColor;

});




let nextButton = document.getElementById("next-btn");
nextButton.addEventListener("click", function () {
    index = (index + 1) % colors.length;
    currentColor = colors[index];
    document.body.style.background = currentColor;
    colorValue.textContent = currentColor;
    colorPicker.value = currentColor;

});

changeButton.addEventListener("click", function () {
    let randomColor = colors[Math.floor(Math.random() * colors.length)];
    let selectedIndex = colors.indexOf(randomColor);
    if (selectedIndex !== -1) {
        index = selectedIndex;
    }
    currentColor = randomColor;
    document.body.style.background = randomColor;
    colorValue.textContent = randomColor;
    colorPicker.value = randomColor;
});

copyButton.addEventListener("click", function () {

     navigator.clipboard.writeText(currentColor)
    .then(function () {
        message.textContent = "✅ Copied!";
        message.style.opacity = "1";
    })
    .catch(function () {
        message.textContent = "❌ Failed to copy!";
        message.style.opacity = "1";
    })
    .finally(function () {
    

    setTimeout(function () {
        message.style.opacity = "0";
        message.textContent = "";
    }, 2000);
 });
});
