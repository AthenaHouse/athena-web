export function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

const ROWS = 5;
const COLS = 28;
const START_DELAY = 0.1;
const STEP = 0.005;

export function buildTriangles() {
    const delays = shuffleArray(
        Array.from({ length: ROWS * COLS }, (_, i) => START_DELAY + i * STEP)
    );
    const triangles = [];
    for (let i = 0; i < ROWS; i++) {
        for (let j = 0; j < COLS; j++) {
            triangles.push({
                key: `${i}-${j}`,
                delay: delays.pop(),
                flipped: (i + j) % 2 === 0,
            });
        }
    }
    return triangles;
}
