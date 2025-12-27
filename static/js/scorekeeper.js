/**
 * Simple Workshop Scorekeeper
 * Standalone score management for workshops
 */

// DOM Elements
const questionDisplay = document.getElementById('question-display');
const questionInput = document.getElementById('question-input');
const setQuestionBtn = document.getElementById('set-question-btn');
const scoresDisplay = document.getElementById('scores-display');
const playerNameInput = document.getElementById('player-name');
const addPlayerBtn = document.getElementById('add-player-btn');
const resetGameBtn = document.getElementById('reset-game-btn');

// Local game state
let players = {};
let currentQuestion = '';

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateScoresDisplay();
    updateQuestionDisplay();
});

// Question Management
setQuestionBtn.onclick = function() {
    const question = questionInput.value.trim();
    currentQuestion = question;
    updateQuestionDisplay();
    questionInput.value = '';
};

questionInput.onkeypress = function(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        setQuestionBtn.click();
    }
};

function updateQuestionDisplay() {
    questionDisplay.textContent = currentQuestion || 'No question set';
}

// Player Management
addPlayerBtn.onclick = function() {
    const name = playerNameInput.value.trim();
    if (name && !players[name]) {
        players[name] = 0;
        updateScoresDisplay();
        playerNameInput.value = '';
    }
};

playerNameInput.onkeypress = function(e) {
    if (e.key === 'Enter') {
        addPlayerBtn.click();
    }
};

// Score Management
function updateScore(name, change) {
    if (players[name] !== undefined) {
        players[name] += change;
        if (players[name] < 0) players[name] = 0; // Don't go negative
        updateScoresDisplay();
    }
}

function removePlayer(name) {
    if (confirm(`Remove ${name} from the game?`)) {
        delete players[name];
        updateScoresDisplay();
    }
}

// Display Updates
function updateScoresDisplay() {
    if (Object.keys(players).length === 0) {
        scoresDisplay.innerHTML = '<div class="no-players">No players yet</div>';
        return;
    }
    
    // Sort by score (highest first)
    const sorted = Object.entries(players).sort((a, b) => b[1] - a[1]);
    
    let html = '';
    sorted.forEach(([name, score]) => {
        html += `
            <div class="score-item">
                <span class="score-name">${escapeHtml(name)}</span>
                <div class="score-controls">
                    <button class="score-btn minus" data-player="${escapeHtml(name)}" data-change="-1">-1</button>
                    <span class="score-value">${score}</span>
                    <button class="score-btn plus" data-player="${escapeHtml(name)}" data-change="1">+1</button>
                    <button class="score-btn plus" data-player="${escapeHtml(name)}" data-change="5">+5</button>
                    <button class="score-btn remove" data-player="${escapeHtml(name)}">×</button>
                </div>
            </div>
        `;
    });
    
    scoresDisplay.innerHTML = html;
}

// Helper function to escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Event delegation for score buttons (set up once)
scoresDisplay.addEventListener('click', function(e) {
    if (e.target.classList.contains('score-btn')) {
        const playerName = e.target.getAttribute('data-player');
        
        if (e.target.classList.contains('remove')) {
            removePlayer(playerName);
        } else {
            const change = parseInt(e.target.getAttribute('data-change'));
            updateScore(playerName, change);
        }
    }
});

// Game Reset
resetGameBtn.onclick = function() {
    if (confirm('Reset the entire game? This will clear all scores and players.')) {
        players = {};
        currentQuestion = '';
        updateScoresDisplay();
        updateQuestionDisplay();
    }
};