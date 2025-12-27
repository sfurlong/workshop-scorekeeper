"""
Simple tests for GameState functionality
"""

import pytest
from gamestate import GameState

def test_player_join():
    """Test basic player joining"""
    game = GameState()
    
    # Test successful join
    assert game.join_player("Alice") == True
    assert "Alice" in game.get_scores()
    assert game.get_scores()["Alice"] == 0
    
    # Test duplicate join
    assert game.join_player("Alice") == False
    
    # Test empty name
    assert game.join_player("") == False
    assert game.join_player("   ") == False

def test_score_management():
    """Test score updates"""
    game = GameState()
    game.join_player("Alice")
    
    # Test score update
    assert game.update_score("Alice", 10) == True
    assert game.get_scores()["Alice"] == 10
    
    # Test score set
    assert game.set_score("Alice", 25) == True
    assert game.get_scores()["Alice"] == 25
    
    # Test invalid player
    assert game.update_score("Bob", 5) == False

def test_question_management():
    """Test question setting and getting"""
    game = GameState()
    
    # Test setting question
    game.set_question("What is 2+2?")
    assert game.get_question() == "What is 2+2?"
    
    # Test empty question
    game.set_question("")
    assert game.get_question() == ""

def test_buzzer_system():
    """Test buzzer functionality"""
    game = GameState()
    game.join_player("Alice")
    game.join_player("Bob")
    
    # Test first buzzer press
    assert game.buzzer_press("Alice") == True
    assert game.get_buzzer_winner() == "Alice"
    assert game.is_buzzer_active() == False
    
    # Test second buzzer press (should fail)
    assert game.buzzer_press("Bob") == False
    assert game.get_buzzer_winner() == "Alice"
    
    # Test buzzer reset
    game.reset_buzzer()
    assert game.get_buzzer_winner() == None
    assert game.is_buzzer_active() == True

def test_game_reset():
    """Test full game reset"""
    game = GameState()
    game.join_player("Alice")
    game.set_question("Test question")
    game.buzzer_press("Alice")
    
    # Reset and verify everything is cleared
    game.reset_game()
    assert len(game.get_scores()) == 0
    assert game.get_question() == ""
    assert game.get_buzzer_winner() == None
    assert game.is_buzzer_active() == True