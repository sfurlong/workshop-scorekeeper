"""
Test configuration and fixtures for Workshop Gameshow System
"""

import pytest
from app import app, socketio

@pytest.fixture
def client():
    """Create a test client for the Flask application"""
    app.config['TESTING'] = True
    with app.test_client() as client:
        yield client

@pytest.fixture
def socketio_client():
    """Create a test client for SocketIO"""
    return socketio.test_client(app)