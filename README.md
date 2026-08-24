# 🪨📄✂️ Rock Paper Scissors

A simple and interactive **Rock Paper Scissors** game built using **HTML, CSS, and JavaScript**.

The player chooses Rock, Paper, or Scissors, and the computer randomly selects its choice. The game then determines the winner and keeps track of the score.

## 🚀 Features

* 🎮 Play against the computer
* 🤖 Random computer choices
* 🏆 Automatic winner detection
* 📊 Score tracking
* 🔄 Reset/restart the game
* 📱 Simple and responsive UI
* ⚡ Built with vanilla JavaScript

## 🛠️ Technologies Used

* **HTML5** — Structure of the game
* **CSS3** — Styling and layout
* **JavaScript** — Game logic and interactions

## 📂 Project Structure

```text
Rock-Paper-Scissors/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## 🎯 How to Play

1. Open the game in your browser.
2. Choose one of:

   * 🪨 Rock
   * 📄 Paper
   * ✂️ Scissors
3. The computer will randomly choose an option.
4. The winner is decided using the following rules:

| Player      | Computer    | Result      |
| ----------- | ----------- | ----------- |
| Rock        | Scissors    | Player wins |
| Paper       | Rock        | Player wins |
| Scissors    | Paper       | Player wins |
| Same choice | Same choice | Draw        |

## 🧠 Game Logic

The JavaScript generates a random choice for the computer and compares it with the player's choice.

```javascript
if (playerChoice === computerChoice) {
    result = "Draw";
} else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")
) {
    result = "You Win!";
} else {
    result = "Computer Wins!";
}
```

## ▶️ Run Locally

Clone the repository:

```bash
git clone https://github.com/your-username/rock-paper-scissors.git
```

Open the project folder:

```bash
cd rock-paper-scissors
```

Then open `index.html` in your browser.

No external libraries or frameworks are required.


## 👨‍💻 Author

**Ahmad**

Built with ❤️ using HTML, CSS & JavaScript.
