/**
 * Workshop Gameshow Client-Side JavaScript
 * Handles WebSocket communication and UI interactions
 */

// Initialize Socket.IO connection
const socket = io();

// Global variables
let currentUser = null;
let isFacilitator = window.location.pathname.includes('facilitator') || window.location.pathname === '/';

// DOM Elements
const elements = {
    // Common elements
    questionDisplay: document.getElementById('question-display'),
    scoresDisplay: document.getElementById('scores-display'),
    
    // Facilitator elements
    questionInput: document.getElementById('question-input'),
    setQuestionBtn: document.getElementById('set-question-btn'),
    resetBuzzerBtn: document.getElementById('reset-buzzer-btn'),
    resetGameBtn: document.getElementById('reset-game-btn'),
    buzzerStatus: document.getElementById('buzzer-status'),
    
    // Attendee elements
    joinSection: document.getElementById('join-section'),
    gameSection: document.getElementById('game-section'),
    attendeeName: document.getElementById('attendee-name'),
    joinBtn: document.getElementById('join-btn'),
    buzzerBtn: document.getElementById('buzzer-btn'),
    buzzerFeedback: document.getElementById('buzzer-feedback'),
    myScore: document.getElementById('my-score'),
    myName: document.getElementById('my-name')
};

// Socket Event Handlers
socket.on('connect', function() {
    console.log('Connected to server');
});

socket.on('disconnect', function() {
    console.log('Disconnected from server');
});

// Game state updates
socket.on('scores_updated', function(data) {
    updateScoresDisplay(data.scores);
});

socket.on('question_changed', function(data) {
    updateQuestionDisplay(data.question);
});

socket.on('buzzer_result', function(data) {
    updateBuzzerResult(data);
});

socket.on('game_reset', function() {
    handleGameReset();
});

// Facilitator Functions
if (isFacilitator) {
    // Set question
    if (elements.setQuestionBtn) {
        elements.setQuestionBtn.addEventListener('click', function() {
            const question = elements.questionInput.value.trim();
            if (question) {
                socket.emit('set_question', { question: question });
                elements.questionInput.value = '';
            }
        });
    }
    
    // Reset buzzer
    if (elements.resetBuzzerBtn) {
        elements.resetBuzzerBtn.addEventListener('click', function() {
            socket.emit('reset_buzzer');
        });
    }
    
    // Reset game
    if (elements.resetGameBtn) {
        elements.resetGameBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to reset the entire game? This will clear all scores and attendees.')) {
                socket.emit('reset_game');
            }
        });
    }
}

// Attendee Functions
if (!isFacilitator) {
    // Join game
    if (elements.joinBtn) {
        elements.joinBtn.addEventListener('click', function() {
            const name = elements.attendeeName.value.trim();
            if (name) {
                socket.emit('join_game', { name: name });
                currentUser = name;
            } else {
                alert('Please enter your name');
            }
        });
    }
    
    // Handle Enter key in name input
    if (elements.attendeeName) {
        elements.attendeeName.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                elements.joinBtn.click();
            }
        });
    }
    
    // Buzzer button
    if (elements.buzzerBtn) {
        elements.buzzerBtn.addEventListener('click', function() {
            if (!elements.buzzerBtn.disabled && currentUser) {
                socket.emit('buzzer_press', { name: currentUser });
                elements.buzzerBtn.disabled = true;
                elements.buzzerBtn.textContent = 'BUZZED!';
            }
        });
    }
    
    // Handle successful join
    socket.on('join_success', function(data) {
        elements.joinSection.style.display = 'none';
        elements.gameSection.style.display = 'block';
        elements.myName.textContent = currentUser;
        elements.myScore.textContent = '0';
    });
    
    // Handle join error
    socket.on('join_error', function(data) {
        alert(data.message);
    });
}

// Utility Functions
function updateScoresDisplay(scores) {
    if (!elements.scoresDisplay) return;
    
    if (Object.keys(scores).length === 0) {
        elements.scoresDisplay.innerHTML = 'No attendees yet';
        return;
    }
    
    // Sort scores by points (descending)
    const sortedScores = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    
    let html = '';
    sortedScores.forEach(([name, score]) => {
        html += `
            <div class="score-item">
                <span class="score-name">${escapeHtml(name)}</span>
                <span class="score-points">${score}</span>
            </div>
        `;
    });
    
    elements.scoresDisplay.innerHTML = html;
    
    // Update individual score for attendees
    if (!isFacilitator && currentUser && elements.myScore) {
        elements.myScore.textContent = scores[currentUser] || '0';
    }
}

function updateQuestionDisplay(question) {
    if (!elements.questionDisplay) return;
    
    elements.questionDisplay.textContent = question || 'No question set';
}

function updateBuzzerResult(data) {
    if (elements.buzzerStatus) {
        // Facilitator view
        if (data.winner) {
            elements.buzzerStatus.textContent = `${data.winner} buzzed in first!`;
            elements.buzzerStatus.style.backgroundColor = '#f39c12';
        } else {
            elements.buzzerStatus.textContent = 'Ready for next question';
            elements.buzzerStatus.style.backgroundColor = '#16213e';
        }
    }
    
    if (!isFacilitator && elements.buzzerFeedback) {
        // Attendee view
        if (data.winner === currentUser) {
            elements.buzzerFeedback.textContent = 'You buzzed in first!';
            elements.buzzerFeedback.className = 'buzzer-feedback first';
        } else if (data.winner) {
            elements.buzzerFeedback.textContent = `${data.winner} buzzed in first`;
            elements.buzzerFeedback.className = 'buzzer-feedback late';
        } else {
            elements.buzzerFeedback.textContent = '';
            elements.buzzerFeedback.className = 'buzzer-feedback';
        }
    }
}

function handleGameReset() {
    if (!isFacilitator) {
        // Reset attendee interface
        elements.joinSection.style.display = 'block';
        elements.gameSection.style.display = 'none';
        elements.attendeeName.value = '';
        currentUser = null;
    }
    
    // Reset displays
    updateScoresDisplay({});
    updateQuestionDisplay('');
    
    if (elements.buzzerStatus) {
        elements.buzzerStatus.textContent = 'Ready for next question';
        elements.buzzerStatus.style.backgroundColor = '#16213e';
    }
    
    // Reset buzzer button
    if (elements.buzzerBtn) {
        elements.buzzerBtn.disabled = false;
        elements.buzzerBtn.textContent = 'BUZZ IN';
    }
}

// Reset buzzer for new question
socket.on('buzzer_reset', function() {
    if (elements.buzzerBtn) {
        elements.buzzerBtn.disabled = false;
        elements.buzzerBtn.textContent = 'BUZZ IN';
    }
    
    if (elements.buzzerFeedback) {
        elements.buzzerFeedback.textContent = '';
        elements.buzzerFeedback.className = 'buzzer-feedback';
    }
    
    if (elements.buzzerStatus) {
        elements.buzzerStatus.textContent = 'Ready for next question';
        elements.buzzerStatus.style.backgroundColor = '#16213e';
    }
});

// Utility function to escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('Gameshow client initialized');
});