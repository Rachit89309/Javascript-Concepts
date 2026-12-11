const colorBtn = document.getElementById("colorBtn");
const resetBtn = document.getElementById("resetBtn");
const picker = document.getElementById("picker");
const colorName = document.getElementById("colorName");

// Random HEX color
colorBtn.addEventListener("click", function () {
  const hex =
    "#" +
    Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, "0");
  document.body.style.backgroundColor = hex;
  colorName.textContent = hex;
  picker.value = hex;
});

// Reset
resetBtn.addEventListener("click", function () {
  document.body.style.backgroundColor = "white";
  colorName.textContent = "white";
  picker.value = "#ffffff";
});

// Color picker
picker.addEventListener("input", function (e) {
  document.body.style.backgroundColor = e.target.value;
  colorName.textContent = e.target.value;
});
