//My app logic

let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let newBtn = document.querySelector("#new-btn");

let turnO = true;

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const resetGame = () => {
  turnO = true;
  enabledBoxes();
  msgContainer.classList.add("hide");
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("box was clicked bro!");
    if (turnO) {
      box.innerText = "O";
      box.style.color = "#6d0909ff";
      turnO = false;
    } else {
      box.innerText = "X";
      box.style.color = "#060930";
      turnO = true;
    }
    box.disabled = true;
    checkWinner();
    // console.log(boxes.box);
  });
});

const disabledBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enabledBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

const showWinner = (winner) => {
  msg.innerText = `Hurrah! Winner is ${winner}`;
  msgContainer.classList.remove("hide");
  disabledBoxes();
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let posi1Val = boxes[pattern[0]].innerText;
    let posi2Val = boxes[pattern[1]].innerText;
    let posi3Val = boxes[pattern[2]].innerText;

    if (posi1Val != "" && posi2Val != "" && posi3Val != "") {
      if (posi1Val === posi2Val && posi2Val === posi3Val) {
        console.log(`Hurrah: winner is ${posi1Val}`);
        showWinner(posi1Val);
      }
    }
  }
};

resetBtn.addEventListener("click", resetGame);
newBtn.addEventListener("click", resetGame);
