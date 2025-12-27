"""
Workshop Scorekeeper - Simple standalone score tracking

A Flask-based scorekeeper for workshops that runs on your laptop
for displaying scores during presentations.
"""

from flask import Flask, render_template
from gamestate import GameState

# Initialize Flask app
app = Flask(__name__)
app.config['SECRET_KEY'] = 'workshop-scorekeeper-secret-key'

# Initialize game state
game = GameState()

@app.route('/')
def index():
    """Main scorekeeper interface"""
    return render_template('facilitator.html')

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)