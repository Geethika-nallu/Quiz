// Quiz Questions Bank
const quizData = [
    {
        question: "Which language provides structure to a webpage?",
        options: ["CSS", "HTML", "JavaScript", "Python"],
        correct: 1 // HTML is at index 1
    },
    {
        question: "What does CSS stand for?",
        options: ["Creative Style Sheets", "Computer Style Sheets", "Cascading Style Sheets", "Complex Style Sheets"],
        correct: 2
    },
    {
        question: "Which property is used to change background color in CSS?",
        options: ["color", "bg-color", "background-color", "paint"],
        correct: 2
    }
];

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15;
let timerInterval;

// Elements
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const timeLeftDisplay = document.getElementById('time-left');
const highScoreDisplay = document.getElementById('high-score-val');
const quizBox = document.getElementById('quiz-box');
const scoreBox = document.getElementById('score-box');
const finalScoreDisplay = document.getElementById('final-score-val');
const restartBtn = document.getElementById('restart-btn');

// Start Quiz
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    quizBox.classList.remove('hidden');
    scoreBox.classList.add('hidden');
    
    // Load high score from LocalStorage
    const savedHighScore = localStorage.getItem('quizHighScore') || 0;
    highScoreDisplay.textContent = savedHighScore;
    
    loadQuestion();
}

// Load current question data
function loadQuestion() {
    clearInterval(timerInterval);
    timeLeft = 15;
    timeLeftDisplay.textContent = timeLeft;
    startTimer();

    const currentQuiz = quizData[currentQuestionIndex];
    questionText.textContent = `${currentQuestionIndex + 1}. ${currentQuiz.question}`;
    
    // Clear old options buttons
    optionsContainer.innerHTML = '';

    // Dynamically build buttons for each choice
    currentQuiz.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.classList.add('option-btn');
        button.textContent = option;
        button.addEventListener('click', () => selectAnswer(index));
        optionsContainer.appendChild(button);
    });
}

// Timer functionality
function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        timeLeftDisplay.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            // Time ran out, force move to next question
            nextQuestion();
        }
    }, 1000);
}

// Handle answer selection
function selectAnswer(selectedIndex) {
    clearInterval(timerInterval);
    const correctIndex = quizData[currentQuestionIndex].correct;

    if (selectedIndex === correctIndex) {
        score++;
    }
    
    nextQuestion();
}

// Move to next question or show final scores
function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        endQuiz();
    }
}

// End Screen processing
function endQuiz() {
    clearInterval(timerInterval);
    quizBox.classList.add('hidden');
    scoreBox.classList.remove('hidden');
    finalScoreDisplay.textContent = `${score} / ${quizData.length}`;

    // Manage persistence with LocalStorage
    const currentHighScore = parseInt(localStorage.getItem('quizHighScore') || 0);
    if (score > currentHighScore) {
        localStorage.setItem('quizHighScore', score);
        highScoreDisplay.textContent = score;
    }
}

// Event Listeners
restartBtn.addEventListener('click', startQuiz);

// Initialize app on load
startQuiz();