let count = 0;
const display = document.getElementById('counter-display');

document.getElementById('increment-btn').addEventListener('click', () => {
    count++;
    updateDisplay();
});

document.getElementById('decrement-btn').addEventListener('click', () => {
    count--;
    updateDisplay();
});

document.getElementById('reset-btn').addEventListener('click', () => {
    count = 0;
    updateDisplay();
});

function updateDisplay() {
    display.textContent = count;
}
updateDisplay();