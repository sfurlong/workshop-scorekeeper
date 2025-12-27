"""
Simple GameState for Workshop Gameshow
Tracks players, scores, and current question in memory
"""

import time
from typing import Dict, Optional

class GameState:
    """Simple in-memory game state management"""
    
    def __init__(self):
        self.players: Dict[str, int] = {}  # name -> score
        self.current_question: str = ""
        self.buzzer_winner: Optional[str] = None
        self.buzzer_timestamp: Optional[float] = None
        self.buzzer_active: bool = True
    
    def join_player(self, name: str) -> bool:
        """Add a new player to the game"""
        if not name or name.strip() == "":
            return False
        
        name = name.strip()
        if name not in self.players:
            self.players[name] = 0
            return True
        return False  # Player already exists
    
    def update_score(self, name: str, points: int) -> bool:
        """Update a player's score"""
        if name in self.players:
            self.players[name] += points
            return True
        return False
    
    def set_score(self, name: str, score: int) -> bool:
        """Set a player's score to a specific value"""
        if name in self.players:
            self.players[name] = score
            return True
        return False
    
    def get_scores(self) -> Dict[str, int]:
        """Get all player scores"""
        return self.players.copy()
    
    def set_question(self, question: str):
        """Set the current question"""
        self.current_question = question.strip()
    
    def get_question(self) -> str:
        """Get the current question"""
        return self.current_question
    
    def buzzer_press(self, name: str) -> bool:
        """Handle a buzzer press - returns True if this player got it first"""
        if not self.buzzer_active or name not in self.players:
            return False
        
        if self.buzzer_winner is None:
            self.buzzer_winner = name
            self.buzzer_timestamp = time.time()
            self.buzzer_active = False
            return True
        
        return False  # Someone already buzzed
    
    def reset_buzzer(self):
        """Reset buzzer for next question"""
        self.buzzer_winner = None
        self.buzzer_timestamp = None
        self.buzzer_active = True
    
    def get_buzzer_winner(self) -> Optional[str]:
        """Get who buzzed in first"""
        return self.buzzer_winner
    
    def is_buzzer_active(self) -> bool:
        """Check if buzzer is active"""
        return self.buzzer_active
    
    def reset_game(self):
        """Reset entire game state"""
        self.players.clear()
        self.current_question = ""
        self.reset_buzzer()
    
    def get_player_count(self) -> int:
        """Get number of players"""
        return len(self.players)
    
    def remove_player(self, name: str) -> bool:
        """Remove a player from the game"""
        if name in self.players:
            del self.players[name]
            return True
        return False