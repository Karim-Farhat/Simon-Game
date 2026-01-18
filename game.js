let userClickedPattern = [];
const buttonColors = ["red", "blue", "green", "yellow"];
let gamePattern = [];
let level = 0;
let gameStarted = false;
let userIndex = 0;
let canClick = false;
let nextSequenceTimeout;
let score = 0;
let highScore = 0;

$(document).on("keydown", function () {
  if (!gameStarted) {
    startGame();
  }
});

$(".btn").on("click", function () {
  if (!gameStarted || !canClick) return;

  let userChosenColour = $(this).attr("id");
  userClickedPattern.push(userChosenColour);

  playSound(userChosenColour);
  animatePress(userChosenColour);

  checkAnswer(userClickedPattern.length - 1);
});

function startGame() {
  level = 0;
  gamePattern = [];
  gameStarted = true;
  nextSequence();
}

function nextSequence() {
  canClick = false;
  userClickedPattern = [];
  userIndex = 0;

  level++;
  $("h1").text("Level " + level);

  let randomNumber = Math.floor(Math.random() * 4);
  let randomChosenColor = buttonColors[randomNumber];
  gamePattern.push(randomChosenColor);

  $("#" + randomChosenColor)
    .fadeOut(100)
    .fadeIn(100);

  playSound(randomChosenColor);

  setTimeout(() => {
    canClick = true;
  }, 500);
}

function checkAnswer(currentIndex) {
  if (userClickedPattern[currentIndex] === gamePattern[currentIndex]) {
    if (userClickedPattern.length === gamePattern.length) {
      nextSequenceTimeout = setTimeout(nextSequence, 1000);
      score++;
      if (score > highScore) {
        highScore = score;
      }
      $("#score").text("Score: " + score);
      $("#highest").text("Highest: " + highScore);
    }
  } else {
    gameOver();
  }
}

function gameOver() {
  playSound("wrong");
  score = 0;
  $("#score").text("Score: " + score);
  clearTimeout(nextSequenceTimeout);

  $("body").addClass("game-over");
  setTimeout(() => {
    $("body").removeClass("game-over");
  }, 200);

  $("h1").text("Game Over, Press Any Key to Restart");

  resetGame();
}

function resetGame() {
  level = 0;
  gamePattern = [];
  userClickedPattern = [];
  gameStarted = false;
  canClick = false;
  userIndex = 0;
}

function playSound(name) {
  let audio = new Audio("sounds/" + name + ".mp3");
  audio.play();
}

function animatePress(currentColor) {
  $("#" + currentColor).addClass("pressed");
  setTimeout(() => {
    $("#" + currentColor).removeClass("pressed");
  }, 100);
}
