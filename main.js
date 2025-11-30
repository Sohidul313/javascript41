const playeroneinput = document.querySelector("#playeroneinput");
const playerOneError = document.querySelector(".playerOneError");
const playerOnebutton = document.querySelector("#button");
const playerOneWrapper = document.querySelector(".playerOneWrapper");

// player two documents
const playerTwoWrapper = document.querySelector(".playerTwoWrapper");
const playerTwoError = document.querySelector(".playerTwoError");
const playertwoinput = document.querySelector("#playertwoinput");
const guessbutton = document.querySelector("#guessbutton");
const playertwohead = document.querySelector(".playertwohead");

// playagin button
const playAgain = document.querySelector(".playAgain");

let playeoneValue = 0;
let chance = 2;

// validation utils funtion
const numberValidator = (info) => {
  const { value, name } = info;
  if (name === "playerOne") {
    //   number validation
    if (isNaN(value)) {
      playerOneError.style.display = "block";
      playerOneError.innerHTML = "Wrong input , input can be Number ";
      return true;
    }
    //   number sanitaization
    if (value > 10 || value < 0) {
      playerOneError.style.display = "block";
      playerOneError.innerHTML = " input Range 0 to 10 ";
      return true;
    }
  } else {
    //   number validation
    if (isNaN(value)) {
      playerTwoError.style.display = "block";
      playerTwoError.innerHTML = "Wrong input , input can be Number ";
      return true;
    }
    //   number sanitaization
    if (value > 10 || value < 0) {
      playerTwoError.style.display = "block";
      playerTwoError.innerHTML = " input Range 0 to 10 ";
      return true;
    }
  }
};

playerOnebutton.addEventListener("click", () => {
  playeoneValue = +playeroneinput.value;
  const playeroneInfo = { value: playeoneValue, name: "playerOne" };
  if (numberValidator(playeroneInfo)) {
    return;
  } else {
    //   now hide the player one wrapper and open the playertwo
    playerOneWrapper.style.display = "none";
    playerTwoWrapper.style.display = "block";
  }
});

// key down funtionality player one
playeroneinput.addEventListener("keydown", (event) => {
  if (event.key === "Backspace") {
    playerOneError.style.display = "none";
    playerOneError.innerHTML = "";
  }
});
// key down funtionality for player two
playertwoinput.addEventListener("keydown", (event) => {
  if (event.key === "Backspace") {
    playerTwoError.style.display = "none";
    playerTwoError.innerHTML = "";
  }
});

// player two task
let playerTwoValue = 0;
guessbutton.addEventListener("click", () => {
  playerTwoValue = +playertwoinput.value;
  const playerTwoinfo = { value: playerTwoValue, name: "playerTwo" };
  if (numberValidator(playerTwoinfo)) {
    return;
  } else {
    if (playeoneValue !== playerTwoValue) {
      chance = chance - 1;
      playertwohead.innerHTML = `Your Chance Remain ${chance}`;
      playerTwoError.style.display = "block";
      playerTwoError.innerHTML = "Wrong Guess Try Again !";
    }
    if (chance === 0) {
      playertwohead.innerHTML = `Your Chance Finished`;
      guessbutton.style.display = "none";
      playertwoinput.disabled = true;
    } else {
      playerTwoError.style.display = "none";
      playertwoinput.disabled = false;
      guessbutton.style.display = "none";
      playertwoinput.style.display = "none";
      playertwohead.innerHTML = `** Congratulation **`;
      playAgain.style.display = "block";
    }
  }
});

playAgain.addEventListener("click", () => {
  window.location.reload();
});
