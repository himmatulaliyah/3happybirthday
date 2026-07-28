const password = "280708";
const dots = document.getElementById("dots");
const display = document.getElementById("display");
const keys = document.querySelectorAll(".key");

let input = "";
let wrongCount = 0;

function updateDisplay(text = "") {
  display.textContent = text || input;

  if (!text) {
    display.style.letterSpacing = "3px";
  } else {
    display.style.letterSpacing = "0.5px";
  }

  display.classList.add("pop");
  setTimeout(() => display.classList.remove("pop"), 200);
}

function updateDots() {
  dots.innerHTML = "";

  for (let i = 0; i < input.length; i++) {
    const dot = document.createElement("div");
    dot.classList.add("dot", "filled");
    dots.appendChild(dot);
  }

  for (let i = input.length; i < 6; i++) {
    const dot = document.createElement("div");
    dot.classList.add("dot");
    dots.appendChild(dot);
  }
}

keys.forEach(key => {
  key.addEventListener("click", () => {

    const val = key.textContent.trim();

    if (val === "Enter") {

      if (input === password) {

        updateDisplay("Access Granted");
        display.style.color = "#66c08a";

        setTimeout(() => {
          window.location.href = "1page.html";
        }, 1000);

      } else {

        wrongCount++;

        if (wrongCount >= 3) {
          updateDisplay("2 _ _ _ _ 8");
        } else {
          updateDisplay("Wrong Password");
        }

        display.style.color = "#ff607e";

        setTimeout(() => {
          input = "";
          updateDots();
          updateDisplay("");
          display.style.color = "";
        }, 1200);

      }

      return;
    }

    // Maksimal 6 digit
    if (input.length < 6) {
      input += val;
      updateDots();
      updateDisplay();
    }

  });
});

updateDots();
updateDisplay();