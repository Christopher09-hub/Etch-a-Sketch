const container = document.querySelector("#container");

function createGrid(squaresPerSide) {
  container.innerHTML = "";

  const squareSize = 640 / squaresPerSide;

  const totalSqaures = squaresPerSide * squaresPerSide;

  for (i = 0; i < totalSqaures; i++) {
    const div = document.createElement("div");
    div.classList.add("grid");

    div.style.width = squareSize + "px";
    div.style.height = squareSize + "px";

    div.addEventListener("mouseenter", () => {
      div.classList.add("hovered");
    });

    container.appendChild(div);
  }
}

createGrid(16);

const button = document.querySelector("#mybutton");

button.addEventListener("click", () => {
  const userNumber = prompt("Please enter a number between 1 and 100");

  const number = Number(userNumber);

  if (isNaN(number)) {
    alert("that's not a valid number!");
  } else if (number < 1 || number > 100) {
    alert("number must be between 1 and 100");
  } else {
    createGrid(number);
  }
});
