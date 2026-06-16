const input = document.getElementById("input");
const output = document.getElementById("output");

// Commands
const commands = {
  help: `
Available commands:
- help
- about
- skills
- projects
- clear
  `,
  about: "I am a frontend developer building modern web projects 🚀",
  skills: "HTML | CSS | JavaScript | Git",
  projects: `
1. Dev Terminal UI
2. To-Do App
3. Portfolio Website
  `,
};

// Command history array
let history = [];
let historyIndex = -1;

// Typing effect
function typeText(text) {
  let i = 0;
  const line = document.createElement("div");
  output.appendChild(line);

  const interval = setInterval(() => {
    line.innerHTML += text[i];
    i++;
    if (i >= text.length) clearInterval(interval);
  }, 15);

  output.scrollTop = output.scrollHeight;
}

// Print normal text
function print(text) {
  const line = document.createElement("div");
  line.innerText = text;
  output.appendChild(line);
  output.scrollTop = output.scrollHeight;
}

// Handle input
input.addEventListener("keydown", function (e) {

  // ENTER key
  if (e.key === "Enter") {
    const value = input.value.trim();

    if (value === "") return;

    // Save to history
    history.push(value);
    historyIndex = history.length;

    print(`harshita@portfolio:~$ ${value}`);

    if (value === "clear") {
      output.innerHTML = "";
    }
    else if (commands[value]) {
      typeText(commands[value]);
    }
    else {
      print("Command not found. Type 'help'");
    }

    input.value = "";
  }

  // UP key (previous command)
  else if (e.key === "ArrowUp") {
    if (history.length === 0) return;

    historyIndex--;
    if (historyIndex < 0) historyIndex = 0;

    input.value = history[historyIndex];
  }

  // DOWN key (next command)
  else if (e.key === "ArrowDown") {
    if (history.length === 0) return;

    historyIndex++;
    if (historyIndex >= history.length) {
      historyIndex = history.length;
      input.value = "";
      return;
    }

    input.value = history[historyIndex];
  }
});

// Welcome message
window.onload = () => {
  typeText("Welcome to Harshita's Developer Terminal 🚀 Type 'help' to start");
};