console.log("jeg er i guessnumber")

const lblMessage = document.querySelector(".message");
console.log(lblMessage);
console.log(lblMessage.textContent)

const lblNumber = document.querySelector(".number");
console.log(lblNumber);

const lblScore = document.querySelector(".score");
console.log(lblScore);

const inpGuess = document.querySelector(".guess");
console.log(inpGuess);

const pbAgain = document.querySelector(".again");
const pbCheck = document.querySelector(".check");

function createRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

let secretNumber = 0;
let guessCount = 0;
function createSecretNumber() {
    secretNumber = createRandomNumber(1, 20)
    lblNumber.textContent = secretNumber;
}

function startNewGame() {
    lblMessage.textContent = "Start guessing...";
    guessCount = 0
    createSecretNumber();
}

function youWin() {
   lblMessage.textContent = "You Win!";
}

let guess = 0;
function testNumber() {
    console.log("testNumber");
    guess = inpGuess.value;
    guessCount++;
    console.log("guess: " + guess);
    lblScore.textContent = 20 - guessCount;

    if (guess == secretNumber) {
        youWin()
    }
    if (guess < secretNumber) {
      //han gætter for lavt
      lblMessage.textContent = "Du har gættet for lavt";
    } else {
     //han gætter for højt
        lblMessage.textContent = "Du har gættet for højt";
    }

}

pbAgain.addEventListener("click", startNewGame);
pbCheck.addEventListener("click", testNumber);





