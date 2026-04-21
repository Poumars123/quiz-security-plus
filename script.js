// script.js - Logique complète de l'examen
// Animation UNIQUEMENT au clic sur "Suivant"

// État global
let currentQuestions = [];
let userAnswers = [];
let currentIndex = 0;
let examStarted = false;
let timerInterval = null;
let timeRemaining = 90 * 60;
let timerEnabled = true;
let soundEnabled = true;
let currentPage = 'home';
let pendingAnimation = false; // Pour savoir si on doit animer la question précédente
let lastAnsweredIndex = -1;   // Dernière question qui a reçu une réponse

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    loadSettings();
    setupEventListeners();
    showPage('home');
});

function loadSettings() {
    const timerToggle = document.getElementById('timerToggle');
    const soundToggle = document.getElementById('soundToggle');
    if (timerToggle) timerEnabled = timerToggle.checked;
    if (soundToggle) soundEnabled = soundToggle.checked;
}

function setupEventListeners() {
    // Thème
    const themeBtn = document.getElementById('themeToggle');
    themeBtn?.addEventListener('click', toggleTheme);
    
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            if (page === 'exam' && !examStarted) {
                startNewExam();
            } else if (page === 'exam' && examStarted) {
                showPage('exam');
            } else if (page === 'results') {
                if (!examStarted) {
                    alert("Veuillez d'abord passer l'examen.");
                    return;
                }
                showPage('results');
            } else {
                showPage(page);
            }
            updateActiveNav(page);
        });
    });
    
    // Bouton démarrer
    const startBtn = document.getElementById('startExamBtn');
    startBtn?.addEventListener('click', startNewExam);
    
    // Paramètres
    const timerToggle = document.getElementById('timerToggle');
    const soundToggle = document.getElementById('soundToggle');
    timerToggle?.addEventListener('change', (e) => timerEnabled = e.target.checked);
    soundToggle?.addEventListener('change', (e) => soundEnabled = e.target.checked);
    
    // Navigation questions
    document.getElementById('prevBtn')?.addEventListener('click', () => {
        if (currentIndex > 0) {
            // Nettoyer les animations avant de changer
            clearOptionAnimations();
            currentIndex--;
            renderQuestion();
        }
    });
    
    document.getElementById('nextBtn')?.addEventListener('click', () => {
        // Vérifier si l'utilisateur a répondu à la question actuelle
        if (userAnswers[currentIndex] === null) {
            alert("Veuillez sélectionner une réponse avant de continuer.");
            return;
        }
        
        // JOUER L'ANIMATION sur la question que l'on quitte
        animateCurrentQuestion();
        
        // Passer à la question suivante APRÈS l'animation
        setTimeout(() => {
            clearOptionAnimations();
            if (currentIndex < 109) {
                currentIndex++;
                renderQuestion();
            }
        }, 800);
    });
    
    document.getElementById('submitExamBtn')?.addEventListener('click', () => {
        // Vérifier si toutes les questions ont une réponse
        const unanswered = userAnswers.filter(a => a === null).length;
        if (unanswered > 0) {
            const confirmSubmit = confirm(`Vous avez ${unanswered} question(s) sans réponse. Voulez-vous vraiment terminer l'examen ?`);
            if (!confirmSubmit) return;
        }
        submitExam();
    });
    
    document.getElementById('restartBtn')?.addEventListener('click', () => {
        startNewExam();
    });
}

function toggleTheme() {
    const body = document.body;
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    body.setAttribute('data-theme', newTheme);
    
    const themeBtn = document.getElementById('themeToggle');
    const icon = themeBtn.querySelector('i');
    icon.className = newTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
}

function showPage(pageName) {
    currentPage = pageName;
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    const targetPage = document.getElementById(`${pageName}Page`);
    if (targetPage) targetPage.classList.add('active');
}

function updateActiveNav(pageName) {
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.dataset.page === pageName) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

function startNewExam() {
    // Réinitialisation
    currentQuestions = getRandomQuestions();
    userAnswers = new Array(110).fill(null);
    currentIndex = 0;
    examStarted = true;
    timeRemaining = timerEnabled ? 90 * 60 : 0;
    pendingAnimation = false;
    lastAnsweredIndex = -1;
    
    // Arrêter l'ancien timer
    if (timerInterval) clearInterval(timerInterval);
    
    // Démarrer le timer
    if (timerEnabled) {
        startTimer();
    } else {
        const timerEl = document.getElementById('timer');
        if (timerEl) timerEl.textContent = "∞";
    }
    
    // Réinitialiser l'UI
    updateProgress();
    updateScoreBadge();
    renderQuestion();
    
    // Afficher la page examen
    showPage('exam');
    updateActiveNav('exam');
}

function startTimer() {
    timerInterval = setInterval(() => {
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            alert("Temps écoulé ! L'examen va être soumis automatiquement.");
            submitExam();
        } else {
            timeRemaining--;
            updateTimerDisplay();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const timerEl = document.getElementById('timer');
    if (!timerEl || !timerEnabled) return;
    
    const mins = Math.floor(timeRemaining / 60);
    const secs = timeRemaining % 60;
    timerEl.textContent = `${mins.toString().padStart(2,'0')}:${secs.toString().padStart(2,'0')}`;
    
    timerEl.classList.remove('warning', 'danger');
    if (timeRemaining < 300) {
        timerEl.classList.add('danger');
    } else if (timeRemaining < 600) {
        timerEl.classList.add('warning');
    }
}

function updateProgress() {
    const progressFill = document.getElementById('progressFill');
    const answeredCount = userAnswers.filter(a => a !== null).length;
    const percent = (answeredCount / 110) * 100;
    if (progressFill) progressFill.style.width = `${percent}%`;
}

function updateScoreBadge() {
    const scoreBadge = document.getElementById('scoreBadge');
    const answeredCount = userAnswers.filter(a => a !== null).length;
    if (scoreBadge) scoreBadge.textContent = `${answeredCount}/110`;
    
    const counter = document.getElementById('questionCounter');
    if (counter) counter.textContent = `Question ${currentIndex + 1} / 110`;
}

function renderQuestion() {
    const q = currentQuestions[currentIndex];
    if (!q) return;
    
    // Mise à jour du badge domaine
    const domainBadge = document.getElementById('domainBadge');
    if (domainBadge) domainBadge.textContent = q.domain;
    
    // Mise à jour du texte
    const questionText = document.getElementById('questionText');
    if (questionText) questionText.textContent = q.text;
    
    // Reconstruire les options
    const optionsContainer = document.getElementById('optionsContainer');
    if (optionsContainer) {
        optionsContainer.innerHTML = '';
        q.options.forEach((opt, idx) => {
            const optDiv = document.createElement('div');
            optDiv.className = 'option';
            // Mettre en surbrillance la réponse sélectionnée (sans animation)
            if (userAnswers[currentIndex] === idx) optDiv.classList.add('selected');
            optDiv.textContent = opt;
            optDiv.addEventListener('click', () => selectAnswer(idx));
            optionsContainer.appendChild(optDiv);
        });
    }
    
    // Mise à jour des boutons
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex === 109;
    
    updateScoreBadge();
}

function selectAnswer(answerIndex) {
    // Enregistrer la réponse SANS animation
    userAnswers[currentIndex] = answerIndex;
    
    // Mettre à jour l'affichage de la sélection
    const options = document.querySelectorAll('.option');
    options.forEach((opt, idx) => {
        if (idx === answerIndex) {
            opt.classList.add('selected');
        } else {
            opt.classList.remove('selected');
        }
    });
    
    updateProgress();
    updateScoreBadge();
}

function animateCurrentQuestion() {
    const currentQ = currentQuestions[currentIndex];
    const userAnswer = userAnswers[currentIndex];
    
    if (userAnswer === null) return; // Pas de réponse à animer
    
    const isCorrect = (userAnswer === currentQ.correct);
    const options = document.querySelectorAll('.option');
    
    // Appliquer l'animation sur la réponse de l'utilisateur
    options.forEach((opt, idx) => {
        if (idx === userAnswer) {
            if (isCorrect) {
                opt.classList.add('correct-animation');
                playSound('correct');
            } else {
                opt.classList.add('wrong-animation');
                playSound('wrong');
                // Afficher aussi la bonne réponse pour l'apprentissage
                setTimeout(() => {
                    options[currentQ.correct].classList.add('correct-animation');
                }, 200);
            }
        }
    });
}

function clearOptionAnimations() {
    const options = document.querySelectorAll('.option');
    options.forEach(opt => {
        opt.classList.remove('correct-animation', 'wrong-animation');
    });
}

function playSound(type) {
    if (!soundEnabled) return;
    // Son optionnel - peut être ajouté plus tard
    try {
        if (type === 'correct') {
            // Pas de son par défaut pour ne pas être intrusif
        } else if (type === 'wrong') {
            // Pas de son par défaut
        }
    } catch(e) {}
}

function submitExam() {
    if (timerInterval) clearInterval(timerInterval);
    
    // Vérifier si toutes les questions ont une réponse
    const unanswered = userAnswers.filter(a => a === null).length;
    if (unanswered > 0) {
        const confirmSubmit = confirm(`Vous avez ${unanswered} question(s) sans réponse. Voulez-vous vraiment terminer l'examen ?`);
        if (!confirmSubmit) return;
    }
    
    // Calculer le score
    let correctCount = 0;
    const domainStats = {};
    
    currentQuestions.forEach((q, idx) => {
        const userAnswer = userAnswers[idx];
        const isCorrect = (userAnswer !== null && userAnswer === q.correct);
        if (isCorrect) correctCount++;
        
        const domainName = q.domain.split(' -')[0];
        if (!domainStats[domainName]) {
            domainStats[domainName] = { total: 0, correct: 0, name: q.domain };
        }
        domainStats[domainName].total++;
        if (isCorrect) domainStats[domainName].correct++;
    });
    
    const percentage = (correctCount / 110) * 100;
    const score = Math.round((correctCount / 110) * 900);
    const passed = score >= 750;
    
    // Afficher les résultats
    displayResults(correctCount, score, passed, percentage, domainStats);
    
    // Aller à la page résultats
    showPage('results');
    updateActiveNav('results');
}

function displayResults(correctCount, score, passed, percentage, domainStats) {
    // Cercle de score
    const scoreCircle = document.getElementById('scoreCircle');
    const degrees = (correctCount / 110) * 360;
    if (scoreCircle) scoreCircle.style.background = `conic-gradient(#00d4ff ${degrees}deg, #333 ${degrees}deg)`;
    
    // Score
    const finalScore = document.getElementById('finalScore');
    if (finalScore) finalScore.textContent = correctCount;
    
    // Statut
    const passStatus = document.getElementById('passStatus');
    if (passStatus) {
        passStatus.textContent = passed ? '✓ FÉLICITATIONS - EXAMEN RÉUSSI ! ✓' : '✗ NON RÉUSSI - Continuez à vous entraîner ! ✗';
        passStatus.className = `pass-status ${passed ? 'pass' : 'fail'}`;
    }
    
    // Détails du score
    const scoreDetails = document.getElementById('scoreDetails');
    if (scoreDetails) {
        scoreDetails.innerHTML = `
            <p><strong>Score final:</strong> ${score}/900</p>
            <p><strong>Bonnes réponses:</strong> ${correctCount}/110 (${percentage.toFixed(1)}%)</p>
            <p><strong>Seuil de réussite:</strong> 750/900 (environ 83%)</p>
        `;
    }
    
    // Résultats par domaine
    const domainResults = document.getElementById('domainResults');
    if (domainResults) {
        domainResults.innerHTML = '<h3>Résultats par domaine</h3><div class="domain-results-grid"></div>';
        const grid = domainResults.querySelector('.domain-results-grid');
        if (grid) {
            grid.style.display = 'flex';
            grid.style.flexWrap = 'wrap';
            grid.style.gap = '1rem';
            grid.style.justifyContent = 'center';
            
            for (const [key, stats] of Object.entries(domainStats)) {
                const percent = Math.round((stats.correct / stats.total) * 100);
                const card = document.createElement('div');
                card.className = 'domain-card';
                card.innerHTML = `
                    <h4>${stats.name.substring(0, 35)}</h4>
                    <p>${stats.correct}/${stats.total}</p>
                    <p style="color: ${percent >= 70 ? '#00aa44' : '#ff4444'}; font-size: 1.2rem; font-weight: bold;">${percent}%</p>
                `;
                grid.appendChild(card);
            }
        }
    }
    
    // Réponses incorrectes avec explications
    const wrongContainer = document.getElementById('wrongAnswersContainer');
    if (wrongContainer) {
        wrongContainer.innerHTML = '';
        let wrongCount = 0;
        
        currentQuestions.forEach((q, idx) => {
            const userAnswer = userAnswers[idx];
            if (userAnswer !== null && userAnswer !== q.correct) {
                wrongCount++;
                const wrongDiv = document.createElement('div');
                wrongDiv.className = 'wrong-item';
                wrongDiv.innerHTML = `
                    <div class="wrong-question">❌ Question ${idx+1}: ${q.text}</div>
                    <div class="wrong-details">
                        <strong>Votre réponse:</strong> ${q.options[userAnswer]}<br>
                        <strong>Réponse correcte:</strong> ${String.fromCharCode(65+q.correct)}. ${q.options[q.correct]}
                    </div>
                    <div class="explanation">
                        <strong>📖 Explication:</strong> ${q.explanationFr}
                    </div>
                `;
                wrongContainer.appendChild(wrongDiv);
            }
        });
        
        if (wrongCount === 0) {
            wrongContainer.innerHTML = '<div style="text-align:center; padding:2rem;"><i class="fas fa-trophy" style="font-size:3rem; color:#ffd700;"></i><p style="margin-top:1rem;">🎉 PARFAIT ! Aucune erreur ! 🎉</p></div>';
        } else {
            const header = document.createElement('div');
            header.style.marginBottom = '1rem';
            header.style.fontWeight = 'bold';
            header.innerHTML = `<i class="fas fa-chart-simple"></i> ${wrongCount} question(s) à revoir`;
            wrongContainer.insertBefore(header, wrongContainer.firstChild);
        }
    }
}