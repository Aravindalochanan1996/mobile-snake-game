import {
  GRID_SIZE,
  createInitialState,
  createRandomIndex,
  queueDirection,
  stepState,
  togglePause
} from "./gameLogic.js";

const TICK_MS = 140;

const board = document.querySelector("#board");
const scoreValue = document.querySelector("#score");
const statusValue = document.querySelector("#status");
const pauseButton = document.querySelector("#pauseButton");
const restartButton = document.querySelector("#restartButton");
const directionButtons = Array.from(document.querySelectorAll("[data-direction]"));

let state = createInitialState(nextFoodSeed(GRID_SIZE * GRID_SIZE));
let timerId = null;

board.style.setProperty("--grid-size", String(GRID_SIZE));

render();
startLoop();

window.addEventListener("keydown", (event) => {
  const direction = mapKeyToDirection(event.key);
  if (!direction) {
    return;
  }

  event.preventDefault();
  state = queueDirection(state, direction);
});

pauseButton.addEventListener("click", () => {
  state = togglePause(state);
  render();
});

restartButton.addEventListener("click", () => {
  resetGame();
});

for (const button of directionButtons) {
  button.addEventListener("click", () => {
    state = queueDirection(state, button.dataset.direction);
  });
}

function startLoop() {
  stopLoop();
  timerId = window.setInterval(() => {
    state = stepState(state, nextFoodSeed(GRID_SIZE * GRID_SIZE));
    render();

    if (state.isGameOver) {
      stopLoop();
    }
  }, TICK_MS);
}

function stopLoop() {
  if (timerId !== null) {
    window.clearInterval(timerId);
    timerId = null;
  }
}

function resetGame() {
  state = createInitialState(nextFoodSeed(GRID_SIZE * GRID_SIZE));
  render();
  startLoop();
}

function render() {
  scoreValue.textContent = String(state.score);
  statusValue.textContent = getStatusText(state);
  pauseButton.textContent = state.isPaused ? "Resume" : "Pause";
  pauseButton.disabled = state.isGameOver;

  const snakeCells = new Set(state.snake.map((segment) => `${segment.x},${segment.y}`));
  const foodKey = state.food ? `${state.food.x},${state.food.y}` : "";
  const headKey = state.snake.length > 0 ? `${state.snake[0].x},${state.snake[0].y}` : "";

  board.innerHTML = "";

  for (let y = 0; y < GRID_SIZE; y += 1) {
    for (let x = 0; x < GRID_SIZE; x += 1) {
      const cell = document.createElement("div");
      const key = `${x},${y}`;

      cell.className = "cell";
      if (snakeCells.has(key)) {
        cell.classList.add("snake");
      }
      if (key === headKey) {
        cell.classList.add("head");
      }
      if (key === foodKey) {
        cell.classList.add("food");
      }

      board.appendChild(cell);
    }
  }
}

function getStatusText(currentState) {
  if (currentState.isGameOver) {
    return "Game over";
  }
  if (currentState.isPaused) {
    return "Paused";
  }
  return "Running";
}

function mapKeyToDirection(key) {
  const normalizedKey = key.toLowerCase();
  const controls = {
    arrowup: "up",
    w: "up",
    arrowdown: "down",
    s: "down",
    arrowleft: "left",
    a: "left",
    arrowright: "right",
    d: "right"
  };

  return controls[normalizedKey] || null;
}

function nextFoodSeed(cellCount) {
  return createRandomIndex(Math.random(), cellCount);
}
