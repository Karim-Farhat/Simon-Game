# Simon Game with Score Tracking (JavaScript Version)

This project is a version of the classic **Simon Game**, implemented using **JavaScript**, **jQuery**, HTML, and CSS. It features score and high score tracking in addition to the standard gameplay.

---

## 🎮 Gameplay

1. Press any key to start the game.
2. A sequence of colors flashes on the screen with sounds.
3. Repeat the sequence by clicking the buttons in the correct order.
4. The sequence grows longer with each level.
5. Scores increase with each correct sequence. High score is saved during the session.
6. Game ends if the wrong color is clicked, displaying "Game Over" and allowing a restart.

---

## ⚙️ Features

* **Level Tracking:** Displays the current level.
* **Score & High Score:** Tracks current score and highest score achieved.
* **Sound Effects:** Each color button has a unique sound.
* **Animations:** Buttons animate when clicked.
* **Game Over Feedback:** Screen flashes red, and the user is prompted to restart.
* **Click Control:** Users cannot click buttons while the sequence is playing.

---

## 📜 JavaScript Logic

### Variables

* `buttonColors` – Array of available colors.
* `gamePattern` – Array storing the current game sequence.
* `userClickedPattern` – Array storing the user's input.
* `level`, `score`, `highScore`, `gameStarted`, `userIndex`, `canClick` – Game state variables.
* `nextSequenceTimeout` – Stores the timeout for the next sequence.

### Event Listeners

* Start the game on key press.
* Track user clicks on color buttons.

### Game Flow Functions

* `startGame()` – Initializes the game and starts the first sequence.
* `nextSequence()` – Generates the next color, updates the level, and flashes the button.
* `checkAnswer(currentIndex)` – Checks user input, updates score, triggers next sequence, or game over.
* `gameOver()` – Plays error sound, flashes screen, resets score, and prompts restart.
* `resetGame()` – Resets all game variables.

### Utility Functions

* `playSound(name)` – Plays audio for the button color or wrong click.
* `animatePress(currentColor)` – Animates the button when pressed.

---

## 🛠️ Technologies Used

* HTML / CSS
* JavaScript
* jQuery for DOM manipulation and events

---

## ▶️ How to Run

1. Clone the repository
2. Open `index.html` in a web browser.
3. Ensure the `sounds` folder contains:

   * `red.mp3`, `blue.mp3`, `green.mp3`, `yellow.mp3`, `wrong.mp3`
4. Press any key to start playing.

---

## 📄 License

Educational and entertainment purposes. Free to fork and modify.

---

## 🙌 Acknowledgments

* Inspired by the classic Simon game.
* jQuery used for simplified DOM handling.
