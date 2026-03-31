export const GRID_SIZE = 16;
export const INITIAL_DIRECTION = "right";

const DIRECTION_VECTORS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 }
};

const OPPOSITE_DIRECTIONS = {
  up: "down",
  down: "up",
  left: "right",
  right: "left"
};

export function createInitialState(randomIndex = 0) {
  const snake = [
    { x: 7, y: 8 },
    { x: 6, y: 8 },
    { x: 5, y: 8 }
  ];

  return {
    width: GRID_SIZE,
    height: GRID_SIZE,
    snake,
    direction: INITIAL_DIRECTION,
    nextDirection: INITIAL_DIRECTION,
    food: placeFood(snake, GRID_SIZE, GRID_SIZE, randomIndex),
    score: 0,
    isGameOver: false,
    isPaused: false
  };
}

export function queueDirection(state, direction) {
  if (!DIRECTION_VECTORS[direction]) {
    return state;
  }

  const activeDirection = state.nextDirection || state.direction;
  if (state.snake.length > 1 && OPPOSITE_DIRECTIONS[activeDirection] === direction) {
    return state;
  }

  return {
    ...state,
    nextDirection: direction
  };
}

export function togglePause(state) {
  if (state.isGameOver) {
    return state;
  }

  return {
    ...state,
    isPaused: !state.isPaused
  };
}

export function stepState(state, randomIndex = 0) {
  if (state.isGameOver || state.isPaused) {
    return state;
  }

  const direction = state.nextDirection || state.direction;
  const head = state.snake[0];
  const movement = DIRECTION_VECTORS[direction];
  const nextHead = wrapPosition(
    {
      x: head.x + movement.x,
      y: head.y + movement.y
    },
    state.width,
    state.height
  );

  const grows = positionsMatch(nextHead, state.food);
  const nextSnake = grows
    ? [nextHead, ...state.snake]
    : [nextHead, ...state.snake.slice(0, -1)];

  if (hitsSelf(nextHead, nextSnake.slice(1))) {
    return {
      ...state,
      direction,
      nextDirection: direction,
      isGameOver: true
    };
  }

  return {
    ...state,
    snake: nextSnake,
    direction,
    nextDirection: direction,
    food: grows ? placeFood(nextSnake, state.width, state.height, randomIndex) : state.food,
    score: grows ? state.score + 1 : state.score
  };
}

export function placeFood(snake, width, height, randomIndex = 0) {
  const occupied = new Set(snake.map((segment) => `${segment.x},${segment.y}`));
  const available = [];

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const key = `${x},${y}`;
      if (!occupied.has(key)) {
        available.push({ x, y });
      }
    }
  }

  if (available.length === 0) {
    return null;
  }

  const index = Math.abs(randomIndex) % available.length;
  return available[index];
}

export function createRandomIndex(randomValue, length) {
  if (length <= 0) {
    return 0;
  }

  return Math.floor(randomValue * length);
}

function hitsSelf(head, body) {
  return body.some((segment) => positionsMatch(segment, head));
}

function wrapPosition(position, width, height) {
  return {
    x: (position.x + width) % width,
    y: (position.y + height) % height
  };
}

function positionsMatch(a, b) {
  return Boolean(a && b) && a.x === b.x && a.y === b.y;
}
