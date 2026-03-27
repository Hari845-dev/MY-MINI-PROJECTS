const questionTime = 5; // seconds per question
const maxQuizTime = 60; // max quiz time in seconds
const totalQuestions = 10; // total questions per round
let currentQ = 0;
let score = 0;
let timer;
let quizTimer;
let quizTimeLeft = maxQuizTime;
let shuffledQuestions = [];

// Function to shuffle array using Fisher-Yates algorithm
function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// Function to get 10 random unique questions
function getShuffledQuestions() {
    const shuffled = shuffleArray(questions);
    return shuffled.slice(0, totalQuestions);
}

function initQuiz() {
    if (currentQ === 0) {
        shuffledQuestions = getShuffledQuestions();
        startQuizTimer();
    }
    showQuestion();
    startTimer();
}

function startQuizTimer() {
    quizTimeLeft = maxQuizTime;
    const quizTimeDisplay = document.getElementById('quizTimeRemaining');
    quizTimeDisplay.textContent = quizTimeLeft;
    
    quizTimer = setInterval(() => {
        quizTimeLeft--;
        quizTimeDisplay.textContent = quizTimeLeft;
        
        if (quizTimeLeft <= 0) {
            clearInterval(quizTimer);
            clearInterval(timer);
            showResults();
        }
    }, 1000);
}

function showQuestion() {
    const questionEl = document.querySelector('.question');
    const optionsEl = document.querySelector('.options');
    const questionCountEl = document.getElementById('questionCount');
    
    const currentQuestion = shuffledQuestions[currentQ];
    questionEl.textContent = `Q${currentQ + 1}: ${currentQuestion.question}`;
    questionCountEl.textContent = `${currentQ + 1}/${totalQuestions}`;
    optionsEl.innerHTML = currentQuestion.options.map((opt, i) => 
        `<label>
            <input type="radio" name="option" value="${i}">
            <span class="option-letter">${String.fromCharCode(97 + i)})</span> ${opt}
        </label>`
    ).join('');
}

function startTimer() {
    let timeLeft = questionTime;
    const progressEl = document.querySelector('.progress');
    const timeDisplay = document.getElementById('timeRemaining');
    const startTime = Date.now();
    
    timeDisplay.textContent = timeLeft;
    progressEl.classList.add('reset');
    progressEl.style.width = '100%';
    
    // Trigger reflow to apply reset transition
    void progressEl.offsetWidth;
    
    progressEl.classList.remove('reset');
    progressEl.style.width = '0%';
    
    timer = setInterval(() => {
        const elapsedTime = Math.floor((Date.now() - startTime) / 1000);
        timeLeft = questionTime - elapsedTime;
        timeDisplay.textContent = Math.max(0, timeLeft);
        
        if(timeLeft <= 0) {
            clearInterval(timer);
            handleAnswer(-1);
        }
    }, 100);
}

function handleAnswer(selectedIdx) {
    clearInterval(timer);
    
    const currentQuestion = shuffledQuestions[currentQ];
    const correctIdx = currentQuestion.correct;
    const options = document.querySelectorAll('label');
    
    options.forEach((opt, i) => {
        opt.classList.remove('correct', 'incorrect');
        if(i === correctIdx) opt.classList.add('correct');
        if(i === selectedIdx && i !== correctIdx) opt.classList.add('incorrect');
    });

    if(selectedIdx === correctIdx) score++;
    
    setTimeout(() => {
        currentQ++;
        if(currentQ < totalQuestions && quizTimeLeft > 0) {
            initQuiz();
        } else {
            clearInterval(quizTimer);
            showResults();
        }
    }, 1500);
}

function showResults() {
    const modal = document.querySelector('.results-modal');
    const starRating = '✦'.repeat(Math.round((score/totalQuestions)*5)) + '✧'.repeat(5 - Math.round((score/totalQuestions)*5));
    
    modal.style.display = 'grid';
    modal.querySelector('.score').textContent = `${score}/${totalQuestions}`;
    modal.querySelector('.star-rating').textContent = starRating;
    
    updateLeaderboard();
}

function updateLeaderboard() {
    const leaderboard = JSON.parse(localStorage.getItem('quizLeaderboard') || '[]');
    leaderboard.push({
        score: score,
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'numeric', day: 'numeric' })
    });
    
    leaderboard.sort((a, b) => b.score - a.score);
    const topScores = leaderboard.slice(0, 5);
    localStorage.setItem('quizLeaderboard', JSON.stringify(topScores));
    
    // Update leaderboard display
    document.querySelector('.leaderboard-list').innerHTML = topScores
        .map((entry, i) => `<li> ${entry.score}/${totalQuestions} - ${entry.date}</li>`)
        .join('');
}

document.addEventListener('click', (e) => {
    if(e.target.closest('label')) {
        const selectedIdx = parseInt(e.target.querySelector('input').value);
        handleAnswer(selectedIdx);
    }
});

function resetQuiz() {
    currentQ = 0;
    score = 0;
    quizTimeLeft = maxQuizTime;
    shuffledQuestions = [];
}

// Initialize leaderboard and quiz
document.addEventListener('DOMContentLoaded', () => {
    updateLeaderboard();
    resetQuiz();
    initQuiz();
});