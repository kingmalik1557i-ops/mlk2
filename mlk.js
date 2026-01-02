// Points
let points = 0;
let mining = false;
let miningRate = 0.001; // per second

// Update total points display
function updateDisplay() {
    document.getElementById('total-power').innerText = Total Points: ${points.toFixed(3)};
}

// Start mining
function startMining() {
    if (!mining) {
        mining = true;
        setInterval(() => {
            points += miningRate;
            updateDisplay();
        }, 1000); // 1 sec interval
    }
}

// Initialize display
window.onload = function() {
    updateDisplay();
};