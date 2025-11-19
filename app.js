// Word storage and state management
let words = [];
let currentWordIndex = -1;
let correctCount = 0;
let attemptCount = 0;
let currentAttempts = 0;

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    loadWords();
    updateWordList();
    updateStats();
});

// Tab switching
function showTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected tab
    document.getElementById(tabName + '-tab').classList.add('active');
    event.target.classList.add('active');

    // Update word list if switching to manage tab
    if (tabName === 'manage') {
        updateWordList();
    }
}

// Load words from localStorage
function loadWords() {
    const savedWords = localStorage.getItem('spellingWords');
    if (savedWords) {
        words = JSON.parse(savedWords);
    } else {
        // Default words for first time users
        words = [
            { word: 'cat', definition: 'A small furry animal that says meow' },
            { word: 'dog', definition: 'A friendly animal that barks and wags its tail' },
            { word: 'sun', definition: 'The bright star in the sky that gives us light and warmth' },
            { word: 'book', definition: 'Something with pages that you read to learn stories' },
            { word: 'tree', definition: 'A tall plant with leaves, branches, and a trunk' }
        ];
        saveWords();
    }
}

// Save words to localStorage
function saveWords() {
    localStorage.setItem('spellingWords', JSON.stringify(words));
}

// Add a new word
function addWord() {
    const wordInput = document.getElementById('new-word');
    const definitionInput = document.getElementById('new-definition');

    const word = wordInput.value.trim().toLowerCase();
    const definition = definitionInput.value.trim();

    if (!word || !definition) {
        alert('Please enter both a word and definition!');
        return;
    }

    // Check if word already exists
    if (words.some(w => w.word === word)) {
        alert('This word already exists!');
        return;
    }

    words.push({ word, definition });
    saveWords();
    updateWordList();

    // Clear inputs
    wordInput.value = '';
    definitionInput.value = '';

    alert('Word added successfully!');
}

// Delete a word
function deleteWord(index) {
    if (confirm('Are you sure you want to delete this word?')) {
        words.splice(index, 1);
        saveWords();
        updateWordList();
    }
}

// Update the word list display
function updateWordList() {
    const wordListDiv = document.getElementById('word-list');

    if (words.length === 0) {
        wordListDiv.innerHTML = '<p style="text-align: center; color: #999;">No words yet. Add some words to get started!</p>';
        return;
    }

    wordListDiv.innerHTML = words.map((w, index) => `
        <div class="word-item">
            <div class="word-item-info">
                <strong>${w.word}</strong>
                <span>${w.definition}</span>
            </div>
            <button class="btn btn-danger" onclick="deleteWord(${index})">Delete</button>
        </div>
    `).join('');
}

// Get next word
function nextWord() {
    if (words.length === 0) {
        alert('Please add some words first in the Manage Words tab!');
        return;
    }

    // Reset for new word
    currentAttempts = 0;
    currentWordIndex = Math.floor(Math.random() * words.length);

    // Hide previous elements
    document.getElementById('word-display').classList.add('hidden');
    document.getElementById('result-area').classList.add('hidden');
    document.getElementById('feedback-area').classList.remove('hidden');

    // Show spelling input
    document.getElementById('spelling-input-area').classList.remove('hidden');
    document.getElementById('spelling-input').value = '';
    document.getElementById('spelling-input').focus();

    // Show hear again button
    document.getElementById('hear-again-btn').classList.remove('hidden');

    // Update instruction
    document.querySelector('.instruction').textContent = 'Listen carefully and spell the word!';

    // Speak the word
    speakWord();
}

// Text-to-speech function
function speakWord() {
    if (currentWordIndex === -1 || !words[currentWordIndex]) return;

    const utterance = new SpeechSynthesisUtterance(words[currentWordIndex].word);
    utterance.rate = 0.8; // Speak a bit slower for clarity
    utterance.pitch = 1;
    utterance.volume = 1;

    speechSynthesis.cancel(); // Cancel any ongoing speech
    speechSynthesis.speak(utterance);
}

// Check spelling
function checkSpelling() {
    if (currentWordIndex === -1) return;

    const userInput = document.getElementById('spelling-input').value.trim().toLowerCase();
    const correctWord = words[currentWordIndex].word;

    attemptCount++;
    currentAttempts++;
    updateStats();

    // Hide spelling input
    document.getElementById('spelling-input-area').classList.add('hidden');
    document.getElementById('feedback-area').classList.add('hidden');
    document.getElementById('hear-again-btn').classList.add('hidden');

    // Show result area
    const resultArea = document.getElementById('result-area');
    resultArea.classList.remove('hidden');

    if (userInput === correctWord) {
        // Correct answer!
        correctCount++;
        updateStats();
        showCorrectResult();
    } else {
        // Incorrect answer
        showIncorrectResult();
    }
}

// Show correct result
function showCorrectResult() {
    const resultArea = document.getElementById('result-area');
    const resultMessage = document.getElementById('result-message');
    const pikachuImg = document.getElementById('pikachu-img');
    const wordDisplay = document.getElementById('word-display');

    resultArea.classList.remove('incorrect');
    resultArea.classList.add('correct');

    // Show happy Pikachu
    pikachuImg.src = 'happy-pikachu.png';
    pikachuImg.alt = 'Happy Pikachu';

    // Show success message
    resultMessage.textContent = '⚡ Great job! ⚡';

    // Show the word and definition
    document.getElementById('current-word').textContent = words[currentWordIndex].word.toUpperCase();
    document.getElementById('word-definition').textContent = words[currentWordIndex].definition;
    wordDisplay.classList.remove('hidden');

    // Show next word button
    document.getElementById('try-again-btn').classList.add('hidden');
    document.getElementById('next-after-correct-btn').classList.remove('hidden');

    // Speak congratulations
    const utterance = new SpeechSynthesisUtterance('Great job! You spelled it correctly!');
    utterance.rate = 0.9;
    speechSynthesis.speak(utterance);
}

// Show incorrect result
function showIncorrectResult() {
    const resultArea = document.getElementById('result-area');
    const resultMessage = document.getElementById('result-message');
    const pikachuImg = document.getElementById('pikachu-img');

    resultArea.classList.remove('correct');
    resultArea.classList.add('incorrect');

    // Show sad Pikachu
    pikachuImg.src = 'sad-pikachu.png';
    pikachuImg.alt = 'Sad Pikachu';

    // Show encouragement message
    resultMessage.textContent = 'Not quite right. Try again!';

    // Show try again button
    document.getElementById('try-again-btn').classList.remove('hidden');
    document.getElementById('next-after-correct-btn').classList.add('hidden');

    // Speak encouragement
    const utterance = new SpeechSynthesisUtterance('Not quite right. Let\'s try again!');
    utterance.rate = 0.9;
    speechSynthesis.speak(utterance);
}

// Try again function
function tryAgain() {
    // Hide result area
    document.getElementById('result-area').classList.add('hidden');
    document.getElementById('feedback-area').classList.remove('hidden');

    // Show spelling input again
    document.getElementById('spelling-input-area').classList.remove('hidden');
    document.getElementById('spelling-input').value = '';
    document.getElementById('spelling-input').focus();

    // Show hear again button
    document.getElementById('hear-again-btn').classList.remove('hidden');

    // Update instruction
    document.querySelector('.instruction').textContent = 'Listen again and try spelling the word!';

    // Speak the word again
    speakWord();
}

// Update stats display
function updateStats() {
    document.getElementById('correct-count').textContent = correctCount;
    document.getElementById('attempt-count').textContent = attemptCount;
}

// Allow Enter key to submit spelling
document.addEventListener('DOMContentLoaded', () => {
    const spellingInput = document.getElementById('spelling-input');
    if (spellingInput) {
        spellingInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                checkSpelling();
            }
        });
    }
});
