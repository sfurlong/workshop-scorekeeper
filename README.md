# Workshop Scorekeeper

A simple, standalone web application for tracking scores during workshops and presentations. Perfect for gamifying learning sessions with real-time score display optimized for screen sharing.

## Features

- **Large, readable display** - Optimized for Zoom screen sharing and projectors
- **Simple score management** - Add players and update scores with +1, +5, -1 buttons
- **Question display** - Show current questions in large, clear text
- **No complexity** - Runs entirely in your browser, no database or multi-user setup needed
- **Mobile responsive** - Works on laptops, tablets, and phones
- **Instant updates** - All changes appear immediately on screen

## Quick Start

### Prerequisites

- Python 3.7 or higher
- pip (Python package installer)

### Installation & Setup

1. **Clone or download this project**
   ```bash
   # If using git
   git clone <repository-url>
   cd workshop-scorekeeper
   
   # Or download and extract the ZIP file
   ```

2. **Create a Python virtual environment**
   ```bash
   python3 -m venv venv
   ```

3. **Activate the virtual environment**
   
   **On macOS/Linux:**
   ```bash
   source venv/bin/activate
   ```
   
   **On Windows:**
   ```bash
   venv\Scripts\activate
   ```

4. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

5. **Run the application**
   ```bash
   python app.py
   ```

6. **Open in your browser**
   - Go to: http://127.0.0.1:5000
   - The scorekeeper interface will load immediately

## How to Use

### During Your Workshop

1. **Set up before participants arrive:**
   - Run the app and open http://127.0.0.1:5000
   - Share your screen or connect to a projector
   - The interface will be visible to all participants

2. **Add players:**
   - Type a participant's name in the "Player name" field
   - Click "Add Player" or press Enter
   - Repeat for all participants

3. **Display questions:**
   - Type your question in the text area
   - Click "Set Question" or press Enter
   - The question appears in large text for everyone to see

4. **Award points:**
   - Use the **+1** button for correct answers
   - Use the **+5** button for exceptional answers
   - Use the **-1** button to subtract points if needed
   - Scores update instantly and are sorted by highest score

5. **Manage players:**
   - Click the **×** button to remove a player
   - Confirmation dialog prevents accidental removal

6. **Reset for new sessions:**
   - Click "Reset Game" to clear all players and scores
   - Confirmation dialog prevents accidental resets

### Tips for Best Results

- **Screen sharing:** The interface is optimized for Zoom and other screen sharing tools
- **Large displays:** Text is sized for readability on projectors and large monitors
- **Mobile friendly:** You can control scores from your phone while presenting
- **No internet required:** Everything runs locally on your laptop

## Technical Details

### Architecture
- **Frontend:** Pure HTML, CSS, and JavaScript (no frameworks)
- **Backend:** Minimal Flask server (just serves static files)
- **Storage:** Client-side only (no database, no persistence)
- **Dependencies:** Flask only (lightweight and fast)

### File Structure
```
workshop-scorekeeper/
├── app.py                 # Flask server
├── requirements.txt       # Python dependencies
├── templates/
│   └── facilitator.html   # Main interface
├── static/
│   ├── css/
│   │   └── style.css      # Responsive styling
│   └── js/
│       └── scorekeeper.js # Client-side logic
└── README.md             # This file
```

### Browser Compatibility
- Chrome, Firefox, Safari, Edge (modern versions)
- Mobile browsers (iOS Safari, Chrome Mobile)
- No special plugins or extensions required

## Troubleshooting

### Common Issues

**"Command not found: python3"**
- Try `python` instead of `python3`
- Make sure Python is installed: https://python.org

**"Port already in use"**
- Another app is using port 5000
- Kill other Flask apps or restart your computer

**"Module not found"**
- Make sure you activated the virtual environment: `source venv/bin/activate`
- Reinstall dependencies: `pip install -r requirements.txt`

**Interface looks broken**
- Hard refresh your browser: Ctrl+F5 (Windows) or Cmd+Shift+R (Mac)
- Check browser console for JavaScript errors

### Getting Help

1. Check that all files are present and in the correct structure
2. Verify Python and pip are working: `python --version` and `pip --version`
3. Make sure the virtual environment is activated (you should see `(venv)` in your terminal)
4. Try running in a different browser

## Customization

### Changing Colors or Fonts
Edit `static/css/style.css` to customize the appearance:
- Colors: Search for `#4CAF50` (green) and `#f44336` (red)
- Fonts: Change `font-family: Arial, sans-serif`
- Sizes: Adjust `font-size` values for different text sizes

### Adding Features
The JavaScript in `static/js/scorekeeper.js` is well-commented and easy to modify:
- Add new score buttons (e.g., +10, +25)
- Change scoring rules
- Add sound effects or animations

## License

This project is open source and available for educational and workshop use.