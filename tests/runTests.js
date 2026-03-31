import assert from "node:assert/strict";

import {
  createInitialState,
  placeFood,
  queueDirection,
  stepState,
  togglePause
} from "../src/gameLogic.js";

const tests = [
  {
    name: "moves the snake forward in the queued direction",
    run() {
      const initialState = createInitialState(0);
      const nextState = stepState(initialState, 0);

      assert.deepEqual(nextState.snake[0], { x: 8, y: 8 });
      assert.equal(nextState.snake.length, initialState.snake.length);
    }
  },
  {
    name: "prevents reversing into the snake body",
    run() {
      const initialState = createInitialState(0);
      const queuedState = queueDirection(initialState, "left");

      assert.equal(queuedState.nextDirection, "right");
    }
  },
  {
    name: "grows the snake and increments score after eating food",
    run() {
      const initialState = createInitialState(0);
      const stateWithFoodAhead = {
        ...initialState,
        food: { x: 8, y: 8 }
      };

      const nextState = stepState(stateWithFoodAhead, 3);

      assert.equal(nextState.score, 1);
      assert.equal(nextState.snake.length, initialState.snake.length + 1);
      assert.notDeepEqual(nextState.food, stateWithFoodAhead.food);
    }
  },
  {
    name: "wraps from the right edge to the left edge without changing size",
    run() {
      const stateAtEdge = {
        ...createInitialState(0),
        snake: [{ x: 15, y: 8 }, { x: 14, y: 8 }, { x: 13, y: 8 }]
      };

      const nextState = stepState(stateAtEdge, 0);

      assert.equal(nextState.isGameOver, false);
      assert.deepEqual(nextState.snake[0], { x: 0, y: 8 });
      assert.equal(nextState.snake.length, stateAtEdge.snake.length);
    }
  },
  {
    name: "wraps from the top edge to the bottom edge without changing size",
    run() {
      const stateAtTopEdge = {
        ...createInitialState(0),
        direction: "up",
        nextDirection: "up",
        snake: [{ x: 7, y: 0 }, { x: 7, y: 1 }, { x: 7, y: 2 }]
      };

      const nextState = stepState(stateAtTopEdge, 0);

      assert.equal(nextState.isGameOver, false);
      assert.deepEqual(nextState.snake[0], { x: 7, y: 15 });
      assert.equal(nextState.snake.length, stateAtTopEdge.snake.length);
    }
  },
  {
    name: "marks game over when the snake collides with itself",
    run() {
      const loopingState = {
        ...createInitialState(0),
        direction: "right",
        nextDirection: "right",
        snake: [
          { x: 4, y: 4 },
          { x: 4, y: 5 },
          { x: 5, y: 5 },
          { x: 5, y: 4 },
          { x: 5, y: 3 },
          { x: 4, y: 3 }
        ]
      };

      const nextState = stepState(loopingState, 0);

      assert.equal(nextState.isGameOver, true);
    }
  },
  {
    name: "places food only on open cells",
    run() {
      const snake = [
        { x: 0, y: 0 },
        { x: 1, y: 0 },
        { x: 0, y: 1 }
      ];

      const food = placeFood(snake, 2, 2, 0);

      assert.deepEqual(food, { x: 1, y: 1 });
    }
  },
  {
    name: "does not toggle pause after game over",
    run() {
      const gameOverState = {
        ...createInitialState(0),
        isGameOver: true
      };

      const nextState = togglePause(gameOverState);

      assert.equal(nextState.isPaused, false);
    }
  }
];

let failures = 0;

for (const currentTest of tests) {
  try {
    currentTest.run();
    console.log(`PASS ${currentTest.name}`);
  } catch (error) {
    failures += 1;
    console.error(`FAIL ${currentTest.name}`);
    console.error(error);
  }
}

if (failures > 0) {
  process.exitCode = 1;
} else {
  console.log(`All ${tests.length} tests passed.`);
}
