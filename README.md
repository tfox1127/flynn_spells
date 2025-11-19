# Flynn's Spelling Bee Practice App ⚡

A fun and interactive spelling practice app designed to help first graders prepare for spelling bees!

## Features

- **Interactive Practice Mode**: Listen to words spoken aloud and practice spelling them
- **Instant Feedback**: See happy Pikachu when correct, sad Pikachu when incorrect
- **Try Again Option**: Encouragement to retry after mistakes
- **Word Management**: Easily add, view, and delete practice words
- **Text-to-Speech**: Words are spoken aloud using the browser's built-in voice
- **Progress Tracking**: Keep track of correct answers and total attempts
- **Persistent Storage**: Words are saved in the browser so they persist between sessions

## How to Use

### Getting Started

1. **Open the App**: Simply open `index.html` in a web browser (Chrome, Firefox, Edge, or Safari)
2. **Add Words**: Click on the "Manage Words" tab to add spelling words and their definitions
3. **Start Practice**: Click on the "Practice" tab to begin spelling practice

### Practice Mode

1. Click **"Next Word"** to hear a word
2. Listen carefully to the word being spoken
3. Click **"Hear Again"** if you need to hear the word again
4. Type the word in the input box
5. Click **"Check"** or press Enter to submit your answer

**If Correct:**
- You'll see a happy Pikachu!
- The word and its definition will be displayed
- Click "Next Word" to continue

**If Incorrect:**
- You'll see a sad Pikachu
- Click "Try Again" to have another go at the same word
- The word will be spoken again for you

### Managing Words

1. Go to the **"Manage Words"** tab
2. Enter a word and its definition
3. Click **"Add Word"**
4. To remove a word, click the **"Delete"** button next to it

The app comes with 5 starter words (cat, dog, sun, book, tree), but you should add your own spelling bee words!

## Customizing Pikachu Images

The app currently uses simple placeholder images. To use real Pikachu images:

1. Find or create two Pikachu images:
   - A happy/excited Pikachu
   - A sad/disappointed Pikachu

2. Save them as:
   - `happy-pikachu.png`
   - `sad-pikachu.png`

3. Place them in the same folder as `index.html`

4. The app will automatically use your new images!

**Recommended image sources:**
- Draw your own Pikachu pictures
- Use copyright-free Pokemon fan art (with proper attribution)
- Create simple drawings with your child

## Adding Voice Recordings (Optional)

Currently, the app uses the browser's built-in text-to-speech. If you want to use your own voice recordings:

1. Record yourself saying each word (save as MP3 or WAV files)
2. Name them like: `word-cat.mp3`, `word-dog.mp3`, etc.
3. Edit the `app.js` file to use audio files instead of speech synthesis

(This requires some JavaScript knowledge - feel free to ask for help!)

## Browser Compatibility

- **Best Experience**: Chrome, Edge (Chromium-based browsers)
- **Good Experience**: Firefox, Safari
- **Note**: Make sure your browser allows audio playback (some browsers block autoplay)

## Tips for Parents

- Start with simple 3-4 letter words
- Add words gradually as your child improves
- Use the definitions to help build vocabulary
- Practice regularly but keep sessions short (10-15 minutes)
- Celebrate progress - the stats show improvement over time!

## Technical Details

- Pure HTML, CSS, and JavaScript (no frameworks required)
- Uses Web Speech API for text-to-speech
- LocalStorage for data persistence
- Works offline once loaded
- No server or installation required

## Troubleshooting

**Word not being spoken?**
- Check your browser's audio settings
- Try clicking "Hear Again"
- Make sure your device volume is up

**Words not saving?**
- Make sure you're using a modern browser
- Check that your browser allows localStorage
- Don't use private/incognito mode

**Images not showing?**
- Make sure the image files are in the same folder as index.html
- Check that the filenames match exactly: `happy-pikachu.png` and `sad-pikachu.png`

## Future Enhancements

Ideas for future versions:
- Multiple difficulty levels
- Sentence usage examples
- Timer challenges
- Achievement badges
- Print practice worksheets
- Mobile app version

## Have Fun!

Remember, practice makes perfect! Keep spelling and have fun with Pikachu! ⚡📚

---

Made with ❤️ for Flynn
