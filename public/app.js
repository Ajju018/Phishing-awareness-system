// State management
let currentQuizIndex = 0;
let score = 0;
let totalQuestions = 0;
let quizzes = [];
let currentQuiz = null;
let userAnswer = null;

// Statistics
let stats = {
    quizzesCompleted: 0,
    totalScore: 0,
    bestScore: 0
};

// Load statistics from localStorage
function loadStats() {
    const saved = localStorage.getItem('phishingBotStats');
    if (saved) {
        stats = JSON.parse(saved);
    }
    updateStatsDisplay();
}

// Save statistics to localStorage
function saveStats() {
    localStorage.setItem('phishingBotStats', JSON.stringify(stats));
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadStats();
    setupTabs();
    setupQuiz();
    loadEducation();
});

// Tab navigation
function setupTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.dataset.tab;

            // Update buttons
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update content
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === `${targetTab}-tab`) {
                    content.classList.add('active');
                }
            });
        });
    });
}

// Quiz setup
function setupQuiz() {
    document.getElementById('start-quiz-btn').addEventListener('click', startQuiz);
    document.getElementById('phishing-btn').addEventListener('click', () => answerQuestion(true));
    document.getElementById('legitimate-btn').addEventListener('click', () => answerQuestion(false));
    document.getElementById('next-btn').addEventListener('click', nextQuestion);
    document.getElementById('restart-quiz-btn').addEventListener('click', () => {
        document.getElementById('quiz-results').classList.add('hidden');
        document.getElementById('quiz-intro').classList.remove('hidden');
        resetQuiz();
    });

    document.getElementById('reset-stats-btn').addEventListener('click', () => {
        if (confirm('Are you sure you want to reset all statistics?')) {
            stats = {
                quizzesCompleted: 0,
                totalScore: 0,
                bestScore: 0
            };
            saveStats();
            updateStatsDisplay();
        }
    });
}

// Start quiz
async function startQuiz() {
    try {
        const response = await fetch('/api/quizzes');
        quizzes = await response.json();
        
        // Shuffle quizzes
        quizzes = shuffleArray([...quizzes]);
        
        currentQuizIndex = 0;
        score = 0;
        totalQuestions = 0;
        userAnswer = null;

        document.getElementById('quiz-intro').classList.add('hidden');
        document.getElementById('quiz-content').classList.remove('hidden');
        document.getElementById('quiz-results').classList.add('hidden');

        loadQuestion();
    } catch (error) {
        console.error('Error loading quizzes:', error);
        alert('Failed to load quizzes. Please try again.');
    }
}

// Load question
function loadQuestion() {
    if (currentQuizIndex >= quizzes.length) {
        showResults();
        return;
    }

    currentQuiz = quizzes[currentQuizIndex];
    userAnswer = null;

    // Update progress
    const progress = ((currentQuizIndex + 1) / quizzes.length) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;
    document.getElementById('quiz-number').textContent = `Question ${currentQuizIndex + 1} of ${quizzes.length}`;
    document.getElementById('score').textContent = `Score: ${score}/${totalQuestions}`;

    // Display email
    const emailDisplay = document.getElementById('email-display');
    emailDisplay.innerHTML = `
        <div class="email-header">
            <div class="email-field">
                <div class="email-field-label">From:</div>
                <div class="email-field-value">${escapeHtml(currentQuiz.content.from)}</div>
            </div>
            <div class="email-field">
                <div class="email-field-label">Subject:</div>
                <div class="email-field-value">${escapeHtml(currentQuiz.content.subject)}</div>
            </div>
        </div>
        <div class="email-body">${escapeHtml(currentQuiz.content.body)}</div>
    `;

    // Reset UI
    document.getElementById('feedback').classList.add('hidden');
    document.getElementById('phishing-btn').disabled = false;
    document.getElementById('legitimate-btn').disabled = false;
    document.getElementById('phishing-btn').style.opacity = '1';
    document.getElementById('legitimate-btn').style.opacity = '1';
}

// Answer question
async function answerQuestion(isPhishing) {
    if (userAnswer !== null) return; // Already answered

    userAnswer = isPhishing;
    totalQuestions++;

    // Disable buttons
    document.getElementById('phishing-btn').disabled = true;
    document.getElementById('legitimate-btn').disabled = true;

    try {
        const response = await fetch('/api/check-answer', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                quizId: currentQuiz.id,
                userAnswer: isPhishing
            })
        });

        const result = await response.json();
        const isCorrect = result.correct;

        if (isCorrect) {
            score++;
        }

        // Show feedback
        const feedback = document.getElementById('feedback');
        const feedbackContent = document.getElementById('feedback-content');
        
        feedback.classList.remove('hidden');
        feedback.classList.remove('correct', 'incorrect');
        feedback.classList.add(isCorrect ? 'correct' : 'incorrect');

        feedbackContent.innerHTML = `
            <strong>${isCorrect ? '✅ Correct!' : '❌ Incorrect'}</strong><br>
            ${result.explanation}
        `;

        // Update score display
        document.getElementById('score').textContent = `Score: ${score}/${totalQuestions}`;

        // Highlight selected button
        if (isPhishing) {
            document.getElementById('phishing-btn').style.opacity = isCorrect ? '1' : '0.5';
            document.getElementById('legitimate-btn').style.opacity = isCorrect ? '0.5' : '1';
        } else {
            document.getElementById('legitimate-btn').style.opacity = isCorrect ? '1' : '0.5';
            document.getElementById('phishing-btn').style.opacity = isCorrect ? '0.5' : '1';
        }

    } catch (error) {
        console.error('Error checking answer:', error);
        alert('Failed to check answer. Please try again.');
    }
}

// Next question
function nextQuestion() {
    currentQuizIndex++;
    loadQuestion();
}

// Show results
function showResults() {
    document.getElementById('quiz-content').classList.add('hidden');
    document.getElementById('quiz-results').classList.remove('hidden');

    const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;
    
    document.getElementById('final-score').textContent = `${percentage}%`;
    document.getElementById('correct-answers').textContent = score;
    document.getElementById('total-questions').textContent = totalQuestions;

    // Update statistics
    stats.quizzesCompleted++;
    stats.totalScore += percentage;
    if (percentage > stats.bestScore) {
        stats.bestScore = percentage;
    }
    saveStats();
    updateStatsDisplay();
}

// Reset quiz
function resetQuiz() {
    currentQuizIndex = 0;
    score = 0;
    totalQuestions = 0;
    currentQuiz = null;
    userAnswer = null;
}

// Load education content
async function loadEducation() {
    try {
        const response = await fetch('/api/education');
        const content = await response.json();

        const educationContent = document.getElementById('education-content');
        educationContent.innerHTML = '';

        for (const [key, data] of Object.entries(content)) {
            const card = document.createElement('div');
            card.className = 'education-card';
            
            let html = `<h3>${data.title}</h3>`;
            
            // Check if content has list items
            if (data.content.includes('**')) {
                // Format markdown-like content
                const lines = data.content.split('\n');
                let formattedContent = '';
                let inList = false;

                lines.forEach(line => {
                    if (line.trim().startsWith('-') || line.trim().match(/^\d+\./)) {
                        if (!inList) {
                            formattedContent += '<ul>';
                            inList = true;
                        }
                        formattedContent += `<li>${line.trim().replace(/^[-•]\s*|\d+\.\s*/, '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</li>`;
                    } else {
                        if (inList) {
                            formattedContent += '</ul>';
                            inList = false;
                        }
                        if (line.trim()) {
                            formattedContent += `<p>${line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</p>`;
                        }
                    }
                });

                if (inList) {
                    formattedContent += '</ul>';
                }

                html += formattedContent;
            } else {
                html += `<p>${data.content.replace(/\n/g, '<br>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</p>`;
            }

            card.innerHTML = html;
            educationContent.appendChild(card);
        }
    } catch (error) {
        console.error('Error loading education content:', error);
    }
}

// Update statistics display
function updateStatsDisplay() {
    document.getElementById('quizzes-completed').textContent = stats.quizzesCompleted;
    
    const avgScore = stats.quizzesCompleted > 0 
        ? Math.round(stats.totalScore / stats.quizzesCompleted) 
        : 0;
    document.getElementById('average-score').textContent = `${avgScore}%`;
    document.getElementById('best-score').textContent = `${stats.bestScore}%`;
}

// Utility functions
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

