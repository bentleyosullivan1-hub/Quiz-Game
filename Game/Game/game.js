// Game State
const gameState = {
    currentCategory: 'all',
    questions: [],
    currentQuestionIndex: 0,
    score: 0,
    answered: 0,
    skipped: 0,
    startTime: null,
    elapsedTime: 0,
    answers: [],
    isAnswering: false
};

// DOM Elements
const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const resultsScreen = document.getElementById('resultsScreen');

const categoryBtns = document.querySelectorAll('.category-btn');
const questionEl = document.getElementById('question');
const questionNumberEl = document.getElementById('questionNumber');
const answerInput = document.getElementById('answerInput');
const submitBtn = document.getElementById('submitBtn');
const skipBtn = document.getElementById('skipBtn');
const quitBtn = document.getElementById('quitBtn');
const feedbackEl = document.getElementById('feedback');
const timerEl = document.getElementById('timer');
const scoreEl = document.getElementById('score');
const restartBtn = document.getElementById('restartBtn');

// Event Listeners
categoryBtns.forEach(btn => {
    btn.addEventListener('click', startQuiz);
});

submitBtn.addEventListener('click', handleSubmit);
skipBtn.addEventListener('click', skipQuestion);
quitBtn.addEventListener('click', quitGame);
restartBtn.addEventListener('click', resetGame);

answerInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !gameState.isAnswering) {
        handleSubmit();
    }
});

// Start Quiz
function startQuiz(e) {
    gameState.currentCategory = e.target.dataset.category;
    gameState.questions = getQuestionsByCategory(gameState.currentCategory);
    gameState.currentQuestionIndex = 0;
    gameState.score = 0;
    gameState.answered = 0;
    gameState.skipped = 0;
    gameState.answers = [];
    gameState.startTime = Date.now();

    updateCategoryDisplay();
    loadQuestion();
    switchScreen('quiz');
    startTimer();
    answerInput.focus();
}

// Load Question
function loadQuestion() {
    if (gameState.currentQuestionIndex >= gameState.questions.length) {
        endQuiz();
        return;
    }

    const question = gameState.questions[gameState.currentQuestionIndex];
    questionEl.textContent = question.q;
    questionNumberEl.textContent = `Question ${gameState.currentQuestionIndex + 1}/${gameState.questions.length}`;
    
    answerInput.value = '';
    feedbackEl.classList.add('hidden');
    feedbackEl.textContent = '';
    
    gameState.isAnswering = false;
    submitBtn.disabled = false;
    submitBtn.textContent = 'Submit Answer';
    
    answerInput.focus();
}

// Handle Submit
function handleSubmit() {
    if (gameState.isAnswering) return;

    const userAnswer = answerInput.value.trim();
    
    if (!userAnswer) {
        showFeedback('Please enter an answer', 'incorrect');
        return;
    }

    gameState.isAnswering = true;
    const question = gameState.questions[gameState.currentQuestionIndex];
    const isCorrect = checkAnswer(userAnswer, question.a);

    if (isCorrect) {
        gameState.score++;
        showFeedback('✓ Correct!', 'correct');
    } else {
        showFeedback(`✗ Incorrect. The correct answer is: ${question.a}`, 'incorrect');
    }

    gameState.answered++;
    gameState.answers.push({
        question: question.q,
        userAnswer: userAnswer,
        correctAnswer: question.a,
        isCorrect: isCorrect,
        skipped: false
    });

    submitBtn.textContent = 'Next Question';
    submitBtn.onclick = nextQuestion;
    updateScore();
}

// Skip Question
function skipQuestion() {
    if (gameState.isAnswering) return;

    const question = gameState.questions[gameState.currentQuestionIndex];
    gameState.skipped++;
    gameState.answers.push({
        question: question.q,
        userAnswer: '',
        correctAnswer: question.a,
        isCorrect: false,
        skipped: true
    });

    nextQuestion();
}

// Next Question
function nextQuestion() {
    gameState.currentQuestionIndex++;
    
    if (gameState.currentQuestionIndex >= gameState.questions.length) {
        endQuiz();
    } else {
        gameState.isAnswering = false;
        submitBtn.onclick = null;
        submitBtn.textContent = 'Submit Answer';
        loadQuestion();
    }
}

// Show Feedback
function showFeedback(message, type) {
    feedbackEl.textContent = message;
    feedbackEl.className = `feedback ${type}`;
}

// Update Score Display
function updateScore() {
    const total = gameState.answered + gameState.skipped;
    scoreEl.textContent = `Score: ${gameState.score}/${total}`;
}

// Update Category Display
function updateCategoryDisplay() {
    const categoryName = gameState.currentCategory.replace(/_/g, ' ').toUpperCase();
    document.getElementById('category').textContent = `Category: ${categoryName}`;
}

// Timer
function startTimer() {
    setInterval(() => {
        if (gameState.startTime) {
            gameState.elapsedTime = Math.floor((Date.now() - gameState.startTime) / 1000);
            timerEl.textContent = `Time: ${gameState.elapsedTime}s`;
        }
    }, 1000);
}

// End Quiz
function endQuiz() {
    switchScreen('results');
    displayResults();
    stopTimer();
}

// Display Results
function displayResults() {
    const total = gameState.answered + gameState.skipped;
    const percentage = total > 0 ? Math.round((gameState.score / total) * 100) : 0;

    document.getElementById('finalScore').textContent = gameState.score;
    document.getElementById('scorePercentage').textContent = `${percentage}% Correct`;
    document.getElementById('answeredCount').textContent = `${gameState.answered} questions answered correctly`;
    document.getElementById('skippedCount').textContent = `${gameState.skipped} questions skipped`;

    // Display review
    const reviewList = document.getElementById('reviewList');
    reviewList.innerHTML = '';

    gameState.answers.forEach((answer, index) => {
        const reviewItem = document.createElement('div');
        
        if (answer.skipped) {
            reviewItem.className = 'review-item skipped';
            reviewItem.innerHTML = `
                <div class="review-item-question">${index + 1}. ${answer.question}</div>
                <div class="review-item-answer">Skipped - Correct answer: ${answer.correctAnswer}</div>
            `;
        } else {
            reviewItem.className = `review-item ${answer.isCorrect ? 'correct' : 'incorrect'}`;
            reviewItem.innerHTML = `
                <div class="review-item-question">${index + 1}. ${answer.question}</div>
                <div class="review-item-answer">Your answer: ${answer.userAnswer}</div>
                ${!answer.isCorrect ? `<div class="review-item-answer">Correct answer: ${answer.correctAnswer}</div>` : ''}
            `;
        }
        
        reviewList.appendChild(reviewItem);
    });
}

// Quit Game
function quitGame() {
    if (confirm('Are you sure you want to quit? Your progress will be lost.')) {
        resetGame();
    }
}

// Reset Game
function resetGame() {
    gameState.currentQuestionIndex = 0;
    gameState.score = 0;
    gameState.answered = 0;
    gameState.skipped = 0;
    gameState.startTime = null;
    gameState.elapsedTime = 0;
    gameState.answers = [];
    gameState.isAnswering = false;

    scoreEl.textContent = 'Score: 0/0';
    timerEl.textContent = 'Time: 0s';
    switchScreen('start');
    answerInput.value = '';
}

// Switch Screen
function switchScreen(screenName) {
    document.querySelectorAll('.screen').forEach(screen => screen.classList.remove('active'));
    
    switch(screenName) {
        case 'start':
            startScreen.classList.add('active');
            break;
        case 'quiz':
            quizScreen.classList.add('active');
            break;
        case 'results':
            resultsScreen.classList.add('active');
            break;
    }
}

// Stop Timer
function stopTimer() {
    gameState.startTime = null;
}

// Initialize - Show start screen
document.addEventListener('DOMContentLoaded', () => {
    switchScreen('start');
});
