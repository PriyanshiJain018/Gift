// ================================
// CONFIGURATION - CUSTOMIZE HERE!
// ================================
const CONFIG = {
    name: "You",                          // His name
    yourName: "Pri",                      // Your name (for the certificate)
    
    googleScriptURL: "",                  // Your Google Script URL
    
    // ================================
    // 🎁 FINAL SURPRISE — GIFT BOX REVEAL
    // This appears after the certificate!
    // ================================
    giftBox: {
        // Add a photo of you two! (put the image file in same folder, or use a URL)
        // Leave empty "" for no photo (will show emoji instead)
        photoURL: "",  // e.g., "our-photo.jpg" or "https://i.imgur.com/xxx.jpg"
        
        // Your personal message that appears with the photo
        message: `Every moment with you is a gift I never knew I needed.
        
Here's to many more adventures, lazy Sundays, and stolen glances.

I love you, always. 💕`,
        
        // Signature
        signature: "Forever yours"
    },
    
    // ================================
    // RELATIONSHIP MILESTONES
    // ================================
    milestones: [
        { emoji: "👋", text: "First hello", date: "Jan 2023" },
        { emoji: "☕", text: "First date", date: "Feb 2023" },
        { emoji: "💕", text: "First 'I love you'", date: "Apr 2023" },
        { emoji: "💍", text: "Got engaged!", date: "Sep 2023" },
        { emoji: "🎉", text: "Today", date: "Feb 2025" }
    ],
    
    // ================================
    // QUESTIONS WITH WITTY REMARKS
    // ================================
    engagementMonth: {
        correct: "September",
        options: ["August", "September", "October", "I plead the fifth"],
        wrongRemarks: [
            "Interesting. The calendar disagrees, but sure.",
            "Our engagement certificate just shed a tear.",
            "I'll pretend I didn't see that.",
            "Hmm, selective memory detected."
        ],
        hint: "Think autumn... 🍂"
    },
    
    whoSaidILoveYou: {
        correct: "You did",
        options: ["You did", "I did", "We said it together", "Still waiting"],
        wrongRemarks: [
            "Rewriting history, are we?",
            "That's... not how I remember it.",
            "Bold revision of events.",
            "My journal entry from that day disagrees."
        ],
        hint: "I remember blushing... 😊"
    },
    
    firstDate: {
        correct: "Coffee shop",
        options: ["Coffee shop", "Restaurant", "Movie theater", "A walk in the park"],
        wrongRemarks: [
            "Were we on the same date?",
            "I think you're thinking of a different person...",
            "Concerning. Very concerning.",
            "Should I be worried?"
        ],
        hint: "It involved caffeine ☕"
    },
    
    favoriteFood: {
        correct: "Pizza",
        options: ["Pizza", "Pasta", "Sushi", "Biryani"],
        wrongRemarks: [
            "And you call yourself my partner?",
            "We need to have a serious conversation.",
            "How many times have I ordered this in front of you?",
            "*dramatically gasps*"
        ],
        hint: "It's cheesy... literally 🧀"
    },
    
    betterCook: {
        correct: "Me, obviously",
        options: ["Me, obviously", "You are", "We're both disasters", "Zomato is"],
        wrongRemarks: [
            "Wrong answer, but I admire the confidence.",
            "I'll remember this next time I cook.",
            "Delusion is strong with this one.",
            "At least you're honest... wait, no."
        ],
        hint: "Flattery will get you everywhere 😉"
    },
    
    birthdayQuarter: {
        correct: "Q3",
        options: ["Q1", "Q2", "Q3", "Q4"],
        wrongRemarks: [
            "You forgot your own birthday quarter?",
            "This is literally about YOU.",
            "I'm concerned now.",
            "Do you need me to send you a calendar invite?"
        ],
        hint: "When do I buy your gift? 🎁"
    },

    // ================================
    // FUN LOADING MESSAGES
    // ================================
    loadingMessages: [
        "Calculating love coefficient...",
        "Scanning for red flags... none found ✓",
        "Measuring heart compatibility...",
        "Consulting the universe...",
        "Analyzing cuddle potential...",
        "Processing inside jokes...",
        "Evaluating snack sharing habits...",
        "Computing future adventures..."
    ],

    // ================================
    // SWIPE CARDS
    // ================================
    swipeCards: [
        "Long walks",
        "Last-minute plans",
        "Talking about ideas",
        "Rewatching things",
        "Silence without awkwardness",
        "Staying in on weekends",
        "Deep conversations at 2am",
        "Spontaneous adventures"
    ],
    
    // ================================
    // SECRET LOVE NOTE
    // ================================
    secretLoveNote: `
        To the one who makes my heart skip,
        
        If you're reading this, you found the secret.
        Just like you found your way into my heart.
        
        Every moment with you feels like magic.
        This silly little app? It's just a tiny reflection
        of how much thought I put into us.
        
        You're my favorite notification,
        my best good morning,
        and my favorite "goodnight."
        
        Always yours,
        — Your person 💕
    `
};

// ================================
// APP STATE
// ================================
const state = {
    currentScreen: 0,
    warmupAnswers: {},
    quizAnswers: {},
    currentCard: 0,
    swipeResults: [],
    valentineMode: false,
    finalAnswer: null,
    wrongAttempts: {},
    totalWrongPerQuestion: {},
    konamiProgress: 0,
    secretKeyBuffer: '',
    loadingMessageIndex: 0,
    giftOpened: false
};

const KONAMI_CODE = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];

const SCREENS = {
    LANDING: 0,
    WARMUP: 1,
    QUIZ: 2,
    SWIPE: 3,
    ANALYSIS: 4,
    MEMORY_LANE: 5,
    ASK: 6,
    FINALE: 7,
    GIFT: 8
};

// ================================
// DOM ELEMENTS
// ================================
const app = document.getElementById('app');
const screenWrapper = document.getElementById('screen-wrapper');
const floatingHearts = document.getElementById('floating-hearts');
const transitionOverlay = document.getElementById('transition-overlay');
const easterEgg = document.getElementById('easter-egg');

// ================================
// KEYBOARD SECRETS
// ================================
document.addEventListener('keydown', (e) => {
    // Konami code
    if (e.keyCode === KONAMI_CODE[state.konamiProgress]) {
        state.konamiProgress++;
        if (state.konamiProgress === KONAMI_CODE.length) {
            showKonamiEasterEgg();
            state.konamiProgress = 0;
        }
    } else {
        state.konamiProgress = 0;
    }
    
    // Secret word "iloveyou"
    state.secretKeyBuffer += e.key.toLowerCase();
    if (state.secretKeyBuffer.length > 20) {
        state.secretKeyBuffer = state.secretKeyBuffer.slice(-20);
    }
    if (state.secretKeyBuffer.includes('iloveyou')) {
        showSecretLoveNote();
        state.secretKeyBuffer = '';
    }
});

function showKonamiEasterEgg() {
    createSparkleExplosion();
    showToast("🎮 Achievement Unlocked: True Gamer! +100 Love Points 💕");
}

function showSecretLoveNote() {
    const modal = document.createElement('div');
    modal.className = 'love-note-modal';
    modal.innerHTML = `
        <div class="love-note-content">
            <div class="love-note-header">💌 Secret Letter</div>
            <pre class="love-note-text">${CONFIG.secretLoveNote}</pre>
            <button class="love-note-close" onclick="this.parentElement.parentElement.remove()">
                Close with love
            </button>
        </div>
    `;
    document.body.appendChild(modal);
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
}

// ================================
// VISUAL EFFECTS
// ================================
function createConfetti() {
    const colors = ['#e86478', '#f4a4b0', '#ffccd5', '#fff0f3', '#ff8fa3', '#ffb3c1', '#ffd700', '#ff69b4'];
    const confettiContainer = document.createElement('div');
    confettiContainer.className = 'confetti-container';
    
    for (let i = 0; i < 150; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        if (Math.random() > 0.5) confetti.style.borderRadius = '50%';
        confettiContainer.appendChild(confetti);
    }
    
    document.body.appendChild(confettiContainer);
    setTimeout(() => confettiContainer.remove(), 5000);
}

function createSparkleExplosion() {
    const container = document.createElement('div');
    container.className = 'sparkle-container';
    
    for (let i = 0; i < 30; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.innerHTML = '✨';
        sparkle.style.left = '50%';
        sparkle.style.top = '50%';
        sparkle.style.setProperty('--tx', (Math.random() - 0.5) * 300 + 'px');
        sparkle.style.setProperty('--ty', (Math.random() - 0.5) * 300 + 'px');
        container.appendChild(sparkle);
    }
    
    document.body.appendChild(container);
    setTimeout(() => container.remove(), 1500);
}

function createHeartBurst() {
    const container = document.createElement('div');
    container.className = 'sparkle-container';
    
    const hearts = ['💕', '💗', '💖', '💝', '❤️', '💘'];
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.className = 'sparkle';
        heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = '50%';
        heart.style.top = '50%';
        heart.style.fontSize = (16 + Math.random() * 20) + 'px';
        heart.style.setProperty('--tx', (Math.random() - 0.5) * 400 + 'px');
        heart.style.setProperty('--ty', (Math.random() - 0.5) * 400 + 'px');
        container.appendChild(heart);
    }
    
    document.body.appendChild(container);
    setTimeout(() => container.remove(), 1500);
}

function createFloatingEmoji(emoji, x, y) {
    const el = document.createElement('div');
    el.className = 'floating-emoji';
    el.textContent = emoji;
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1000);
}

// ================================
// DATA COLLECTION
// ================================
function collectAndSendData(finalAnswer) {
    if (!CONFIG.googleScriptURL) {
        console.log("Data:", getCollectedData(finalAnswer));
        return;
    }
    
    fetch(CONFIG.googleScriptURL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(getCollectedData(finalAnswer))
    }).catch(err => console.log('Error:', err));
}

function getCollectedData(finalAnswer) {
    const swipeSummary = state.swipeResults.map(r => `${r.reaction} ${r.card}`).join(', ');
    
    return {
        timestamp: new Date().toISOString(),
        defaultMood: state.warmupAnswers.mood || '',
        superpower: state.warmupAnswers.superpower || '',
        goodEvening: state.warmupAnswers.evening || '',
        engagementGuess: state.quizAnswers.engagement || '',
        whoSaidILoveYou: state.quizAnswers.iloveyou || '',
        firstDate: state.quizAnswers.firstdate || '',
        favoriteFood: state.quizAnswers.food || '',
        betterCook: state.quizAnswers.cook || '',
        birthdayQuarter: state.quizAnswers.birthday || '',
        totalWrongAttempts: Object.values(state.wrongAttempts).reduce((a, b) => a + b, 0),
        swipe1: state.swipeResults[0] ? `${state.swipeResults[0].reaction} ${state.swipeResults[0].card}` : '',
        swipe2: state.swipeResults[1] ? `${state.swipeResults[1].reaction} ${state.swipeResults[1].card}` : '',
        swipe3: state.swipeResults[2] ? `${state.swipeResults[2].reaction} ${state.swipeResults[2].card}` : '',
        swipe4: state.swipeResults[3] ? `${state.swipeResults[3].reaction} ${state.swipeResults[3].card}` : '',
        swipe5: state.swipeResults[4] ? `${state.swipeResults[4].reaction} ${state.swipeResults[4].card}` : '',
        swipe6: state.swipeResults[5] ? `${state.swipeResults[5].reaction} ${state.swipeResults[5].card}` : '',
        swipe7: state.swipeResults[6] ? `${state.swipeResults[6].reaction} ${state.swipeResults[6].card}` : '',
        swipe8: state.swipeResults[7] ? `${state.swipeResults[7].reaction} ${state.swipeResults[7].card}` : '',
        valentineAnswer: finalAnswer,
        allSwipes: swipeSummary
    };
}

// ================================
// EASTER EGG - Long Press
// ================================
let pressTimer = null;

app.addEventListener('mousedown', startPress);
app.addEventListener('touchstart', startPress);
app.addEventListener('mouseup', endPress);
app.addEventListener('mouseleave', endPress);
app.addEventListener('touchend', endPress);
easterEgg.addEventListener('click', () => easterEgg.classList.add('hidden'));

function startPress(e) {
    if (e.target.tagName === 'BUTTON') return;
    pressTimer = setTimeout(() => easterEgg.classList.remove('hidden'), 1500);
}

function endPress() {
    if (pressTimer) clearTimeout(pressTimer);
}

// ================================
// FLOATING HEARTS
// ================================
function createFloatingHearts() {
    floatingHearts.innerHTML = '';
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = Math.random() > 0.7 ? '💕' : '♥';
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.animationDelay = `${Math.random() * 5}s`;
        heart.style.animationDuration = `${3 + Math.random() * 4}s`;
        heart.style.fontSize = `${12 + Math.random() * 16}px`;
        floatingHearts.appendChild(heart);
    }
}

// ================================
// TRANSITIONS
// ================================
function transitionTo(nextScreen) {
    if (nextScreen === SCREENS.MEMORY_LANE) {
        screenWrapper.classList.add('fade-out');
        setTimeout(() => {
            state.valentineMode = true;
            app.classList.remove('normal-mode');
            app.classList.add('valentine-mode');
            createFloatingHearts();
            floatingHearts.classList.add('active');
            state.currentScreen = nextScreen;
            renderScreen();
            screenWrapper.classList.remove('fade-out');
        }, 300);
        return;
    }
    
    if (nextScreen === SCREENS.ASK) {
        screenWrapper.classList.add('fade-out');
        setTimeout(() => {
            transitionOverlay.classList.remove('hidden');
            transitionOverlay.classList.add('animate');
            createSparkleExplosion();
            setTimeout(() => {
                state.currentScreen = nextScreen;
                renderScreen();
                transitionOverlay.classList.add('hidden');
                transitionOverlay.classList.remove('animate');
                screenWrapper.classList.remove('fade-out');
            }, 600);
        }, 300);
        return;
    }
    
    if (nextScreen === SCREENS.FINALE) {
        screenWrapper.classList.add('fade-out');
        setTimeout(() => {
            state.currentScreen = nextScreen;
            renderScreen();
            screenWrapper.classList.remove('fade-out');
            setTimeout(() => createConfetti(), 300);
        }, 300);
        return;
    }
    
    if (nextScreen === SCREENS.GIFT) {
        screenWrapper.classList.add('fade-out');
        setTimeout(() => {
            state.currentScreen = nextScreen;
            renderScreen();
            screenWrapper.classList.remove('fade-out');
        }, 300);
        return;
    }
    
    screenWrapper.classList.add('fade-out');
    setTimeout(() => {
        state.currentScreen = nextScreen;
        renderScreen();
        screenWrapper.classList.remove('fade-out');
    }, 300);
}

// ================================
// QUIZ HANDLERS
// ================================
function showWittyRemark(questionId, selectedAnswer, configKey) {
    const config = CONFIG[configKey];
    
    if (selectedAnswer === config.correct) {
        return true;
    } else {
        if (!state.wrongAttempts[questionId]) state.wrongAttempts[questionId] = 0;
        if (!state.totalWrongPerQuestion[questionId]) state.totalWrongPerQuestion[questionId] = 0;
        
        state.wrongAttempts[questionId]++;
        state.totalWrongPerQuestion[questionId]++;
        
        const remarkIndex = Math.floor(Math.random() * config.wrongRemarks.length);
        let remark = config.wrongRemarks[remarkIndex];
        
        if (state.totalWrongPerQuestion[questionId] >= 3 && config.hint) {
            remark += `<br><span class="hint">Hint: ${config.hint}</span>`;
        }
        
        const remarkEl = document.getElementById(`remark-${questionId}`);
        if (remarkEl) {
            remarkEl.innerHTML = remark;
            remarkEl.classList.remove('hidden');
            remarkEl.classList.add('shake');
            setTimeout(() => remarkEl.classList.remove('shake'), 500);
        }
        
        return false;
    }
}

function selectQuizAnswer(questionId, answer, configKey) {
    const isCorrect = showWittyRemark(questionId, answer, configKey);
    
    if (isCorrect) {
        state.quizAnswers[questionId] = answer;
        const remarkEl = document.getElementById(`remark-${questionId}`);
        if (remarkEl) remarkEl.classList.add('hidden');
        createFloatingEmoji('✓', window.innerWidth / 2, window.innerHeight / 2);
        renderScreen();
    }
}

// ================================
// GIFT BOX HANDLER
// ================================
function openGiftBox() {
    if (state.giftOpened) return;
    state.giftOpened = true;
    
    const giftBox = document.querySelector('.gift-box');
    const giftContent = document.querySelector('.gift-content');
    
    giftBox.classList.add('opening');
    createHeartBurst();
    
    setTimeout(() => {
        giftBox.classList.add('opened');
        giftContent.classList.add('revealed');
    }, 600);
}

// ================================
// SCREEN TEMPLATES
// ================================
function getLandingScreen() {
    return `
        <div class="screen-content">
            <div class="landing-icon">👋</div>
            <h1 class="landing-title">Hello, ${CONFIG.name}</h1>
            <p class="landing-subtitle">
                This is a small experiment.<br>
                No right answers. No judgment. No pressure.
            </p>
            <button class="primary-btn" onclick="transitionTo(${SCREENS.WARMUP})">
                Start the experiment
                <span class="btn-arrow">→</span>
            </button>
            <p class="version-text">Version 1.0 | Built with curiosity</p>
            <p class="secret-hint">psst... there are secrets hidden here 🤫</p>
        </div>
    `;
}

function getWarmupScreen() {
    const questions = [
        {
            id: 'mood',
            question: "Your default mood most days?",
            options: ["Calm", "Overthinking but pretending not to", "Hungry", "Depends on coffee"]
        },
        {
            id: 'superpower',
            question: "Pick one superpower (purely hypothetical):",
            options: ["Time travel (with bugs)", "Invisibility (limited battery)", "Mind reading (opt-out allowed)", "Unlimited focus for 2 hours/day"]
        },
        {
            id: 'evening',
            question: "Your idea of a good evening:",
            options: ["Doing something productive", "Doing nothing, professionally", "Long conversations", "A mix of chaos and comfort"]
        }
    ];
    
    let html = questions.map((q, idx) => `
        <div class="question-block">
            <p class="question-number">Q${idx + 1}</p>
            <p class="question-text">${q.question}</p>
            <div class="options-grid">
                ${q.options.map(opt => `
                    <button class="option-btn ${state.warmupAnswers[q.id] === opt ? 'selected' : ''}" 
                            onclick="selectWarmupAnswer('${q.id}', '${opt.replace(/'/g, "\\'")}')">
                        ${opt}
                    </button>
                `).join('')}
            </div>
        </div>
    `).join('');
    
    const allAnswered = questions.every(q => state.warmupAnswers[q.id]);
    
    return `
        <div class="screen-content">
            <h2 class="section-heading">Let's see how well this app knows you.</h2>
            <div class="questions-container">${html}</div>
            <button class="primary-btn ${!allAnswered ? 'disabled' : ''}" 
                    onclick="${allAnswered ? `transitionTo(${SCREENS.QUIZ})` : ''}"
                    ${!allAnswered ? 'disabled' : ''}>
                Proceed →
            </button>
        </div>
    `;
}

function getQuizScreen() {
    const questions = [
        { id: 'engagement', configKey: 'engagementMonth', question: "Our engagement month was:" },
        { id: 'iloveyou', configKey: 'whoSaidILoveYou', question: "Who said 'I love you' first?" },
        { id: 'firstdate', configKey: 'firstDate', question: "Our first date was at:" },
        { id: 'food', configKey: 'favoriteFood', question: "My favorite food is:" },
        { id: 'cook', configKey: 'betterCook', question: "Who's the better cook?" },
        { id: 'birthday', configKey: 'birthdayQuarter', question: "Your birthday falls in:" }
    ];
    
    let html = questions.map((q, idx) => {
        const config = CONFIG[q.configKey];
        return `
            <div class="question-block">
                <p class="question-number">Q${idx + 1}</p>
                <p class="question-text">${q.question}</p>
                <div class="options-grid ${q.id === 'birthday' ? 'quarter-options' : ''}">
                    ${config.options.map(opt => `
                        <button class="option-btn ${state.quizAnswers[q.id] === opt ? 'selected correct' : ''}" 
                                onclick="selectQuizAnswer('${q.id}', '${opt.replace(/'/g, "\\'")}', '${q.configKey}')"
                                ${state.quizAnswers[q.id] ? 'disabled' : ''}>
                            ${opt}
                        </button>
                    `).join('')}
                </div>
                <div id="remark-${q.id}" class="witty-remark hidden"></div>
            </div>
        `;
    }).join('');
    
    const allAnswered = questions.every(q => state.quizAnswers[q.id]);
    
    return `
        <div class="screen-content">
            <h2 class="section-heading">How well do you know us? 🤔</h2>
            <p class="quiz-subtitle">Choose wisely. Wrong answers will be judged.</p>
            <div class="questions-container">${html}</div>
            <button class="primary-btn ${!allAnswered ? 'disabled' : ''}" 
                    onclick="${allAnswered ? `transitionTo(${SCREENS.SWIPE})` : ''}"
                    ${!allAnswered ? 'disabled' : ''}>
                Continue →
            </button>
        </div>
    `;
}

function getSwipeScreen() {
    const card = CONFIG.swipeCards[state.currentCard];
    
    return `
        <div class="screen-content">
            <h2 class="section-heading">Rapid fire. Don't overthink.</h2>
            <p class="swipe-instruction">React to each card</p>
            
            <div class="card-stack">
                <div class="swipe-card" id="swipe-card">
                    <p class="card-text">${card}</p>
                </div>
                <div class="card-progress">
                    ${state.currentCard + 1} / ${CONFIG.swipeCards.length}
                </div>
            </div>
            
            <div class="swipe-buttons">
                <button class="swipe-btn dislike" onclick="handleSwipe('👎', event)">👎</button>
                <button class="swipe-btn meh" onclick="handleSwipe('🤷', event)">🤷</button>
                <button class="swipe-btn like" onclick="handleSwipe('👍', event)">👍</button>
            </div>
        </div>
    `;
}

function getAnalyzingScreen() {
    return `
        <div class="screen-content analyzing">
            <div class="loader"></div>
            <p class="analyzing-text" id="loading-message">${CONFIG.loadingMessages[0]}</p>
        </div>
    `;
}

function startLoadingAnimation() {
    let index = 0;
    return setInterval(() => {
        index = (index + 1) % CONFIG.loadingMessages.length;
        const el = document.getElementById('loading-message');
        if (el) {
            el.style.opacity = 0;
            setTimeout(() => {
                el.textContent = CONFIG.loadingMessages[index];
                el.style.opacity = 1;
            }, 200);
        }
    }, 600);
}

function getAnalysisScreen() {
    const totalWrong = Object.values(state.wrongAttempts).reduce((a, b) => a + b, 0);
    
    let memoryRating = "Photographic 📸";
    if (totalWrong > 8) memoryRating = "Needs GPS 🗺️";
    else if (totalWrong > 5) memoryRating = "Selective hearing 👂";
    else if (totalWrong > 2) memoryRating = "Minor glitches 🔧";
    else if (totalWrong > 0) memoryRating = "Almost perfect ✨";
    
    let personality = "A beautiful mystery";
    if (state.warmupAnswers.mood === "Overthinking but pretending not to") {
        personality = "Secretly deep thinker 🧠";
    } else if (state.warmupAnswers.mood === "Hungry") {
        personality = "Food-motivated genius 🍕";
    } else if (state.warmupAnswers.mood === "Calm") {
        personality = "Zen master in training 🧘";
    } else if (state.warmupAnswers.mood === "Depends on coffee") {
        personality = "Caffeine-powered human ☕";
    }
    
    return `
        <div class="screen-content">
            <h2 class="section-heading">Preliminary Results 🧪</h2>
            
            <div class="results-container">
                <div class="result-item">
                    <span class="result-label">Compatibility Score</span>
                    <span class="result-value highlight">Off the charts 💕</span>
                </div>
                <div class="result-item">
                    <span class="result-label">Personality Type</span>
                    <span class="result-value">${personality}</span>
                </div>
                <div class="result-item">
                    <span class="result-label">Memory Rating</span>
                    <span class="result-value">${memoryRating}</span>
                </div>
                <div class="result-item">
                    <span class="result-label">Wrong Guesses</span>
                    <span class="result-value">${totalWrong} ${totalWrong === 1 ? 'oops' : 'oopsies'}</span>
                </div>
            </div>
            
            <p class="disclaimer">Model accuracy: questionable. Intentions: extremely sincere.</p>
            
            <button class="primary-btn" onclick="transitionTo(${SCREENS.MEMORY_LANE})">
                Continue anyway
            </button>
        </div>
    `;
}

function getMemoryLaneScreen() {
    const milestones = CONFIG.milestones.map((m, i) => `
        <div class="milestone" style="animation-delay: ${i * 0.3}s">
            <div class="milestone-emoji">${m.emoji}</div>
            <div class="milestone-content">
                <div class="milestone-text">${m.text}</div>
                <div class="milestone-date">${m.date}</div>
            </div>
        </div>
    `).join('');
    
    return `
        <div class="screen-content memory-lane">
            <h2 class="section-heading">Our little journey 💕</h2>
            
            <div class="timeline">
                ${milestones}
            </div>
            
            <button class="primary-btn valentine-btn" onclick="transitionTo(${SCREENS.ASK})">
                Continue →
            </button>
        </div>
    `;
}

function getAskScreen() {
    return `
        <div class="screen-content ask-screen">
            <div class="heart-icon">♥</div>
            <h2 class="final-heading">One last thing...</h2>
            
            <div class="ask-text">
                <p class="highlight-text" id="typewriter"></p>
            </div>
            
            <div id="ask-error" class="error-toast hidden">
                Nice try. That option doesn't exist here 💕
            </div>
            
            <div class="ask-buttons" id="ask-buttons" style="opacity: 0;">
                <button class="yes-btn" onclick="handleYes('Yes')">Yes</button>
                <button class="yes-btn confident" onclick="handleYes('Yes, absolutely')">Yes, absolutely</button>
            </div>
            
            <button class="secret-no" onclick="handleSecretNo()">·</button>
        </div>
    `;
}

function startTypewriter() {
    const text = "Will you be my Valentine?";
    const el = document.getElementById('typewriter');
    const buttons = document.getElementById('ask-buttons');
    let i = 0;
    
    const interval = setInterval(() => {
        if (i < text.length) {
            el.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(interval);
            setTimeout(() => {
                buttons.style.transition = 'opacity 0.5s ease';
                buttons.style.opacity = 1;
            }, 300);
        }
    }, 80);
}

function getFinaleScreen() {
    const today = new Date().toLocaleDateString('en-US', { 
        month: 'long', 
        day: 'numeric', 
        year: 'numeric' 
    });
    
    return `
        <div class="screen-content finale">
            <div class="finale-hearts">
                <span>♥</span>
                <span>♥</span>
                <span>♥</span>
            </div>
            
            <h2 class="finale-heading">You've made me the happiest</h2>
            <p class="finale-text">This app is now emotionally complete.</p>
            
            <div class="certificate">
                <div class="certificate-inner">
                    <div class="certificate-header">Certificate of</div>
                    <div class="certificate-title">Being My Valentine</div>
                    <div class="certificate-body">
                        This certifies that<br>
                        <span class="certificate-name">${CONFIG.name}</span><br>
                        has officially agreed to be the Valentine of<br>
                        <span class="certificate-name">${CONFIG.yourName}</span>
                    </div>
                    <div class="certificate-date">${today}</div>
                    <div class="certificate-seal">💕</div>
                </div>
            </div>
            
            <p class="thank-you">Screenshot this. It's legally binding.* <br><span class="tiny">*not actually legally binding</span></p>
            
            <button class="primary-btn valentine-btn" onclick="transitionTo(${SCREENS.GIFT})" style="margin-top: 24px;">
                Wait... there's more! 🎁
            </button>
        </div>
    `;
}

function getGiftScreen() {
    const hasPhoto = CONFIG.giftBox.photoURL && CONFIG.giftBox.photoURL.length > 0;
    
    const photoContent = hasPhoto 
        ? `<img src="${CONFIG.giftBox.photoURL}" alt="Us" class="gift-photo" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
           <div class="gift-photo-fallback" style="display:none;">📸</div>`
        : `<div class="gift-photo-fallback">💑</div>`;
    
    return `
        <div class="screen-content gift-screen">
            <h2 class="section-heading">One more surprise...</h2>
            <p class="gift-instruction">Tap the gift to open it 🎁</p>
            
            <div class="gift-box" onclick="openGiftBox()">
                <div class="gift-lid">
                    <div class="gift-bow"></div>
                </div>
                <div class="gift-base"></div>
            </div>
            
            <div class="gift-content">
                <div class="gift-photo-container">
                    ${photoContent}
                </div>
                <div class="gift-message">
                    ${CONFIG.giftBox.message.split('\n').map(line => `<p>${line}</p>`).join('')}
                </div>
                <div class="gift-signature">${CONFIG.giftBox.signature}</div>
            </div>
            
            <div class="final-note">
                <p>Thank you for going through all of this.</p>
                <p>You mean everything to me. 💕</p>
            </div>
        </div>
    `;
}

// ================================
// RENDER
// ================================
function renderScreen() {
    const screens = {
        [SCREENS.LANDING]: getLandingScreen,
        [SCREENS.WARMUP]: getWarmupScreen,
        [SCREENS.QUIZ]: getQuizScreen,
        [SCREENS.SWIPE]: getSwipeScreen,
        [SCREENS.ANALYSIS]: getAnalysisScreen,
        [SCREENS.MEMORY_LANE]: getMemoryLaneScreen,
        [SCREENS.ASK]: getAskScreen,
        [SCREENS.FINALE]: getFinaleScreen,
        [SCREENS.GIFT]: getGiftScreen
    };
    
    screenWrapper.innerHTML = screens[state.currentScreen]();
    
    if (state.currentScreen === SCREENS.ASK) {
        setTimeout(startTypewriter, 500);
    }
}

// ================================
// EVENT HANDLERS
// ================================
function selectWarmupAnswer(questionId, answer) {
    state.warmupAnswers[questionId] = answer;
    renderScreen();
}

function handleSwipe(reaction, event) {
    if (event) {
        const rect = event.target.getBoundingClientRect();
        createFloatingEmoji(reaction, rect.left + rect.width/2, rect.top);
    }
    
    const card = document.getElementById('swipe-card');
    if (card) {
        card.style.transform = reaction === '👍' ? 'translateX(100px) rotate(10deg)' : 
                               reaction === '👎' ? 'translateX(-100px) rotate(-10deg)' : 
                               'translateY(-50px)';
        card.style.opacity = '0';
    }
    
    state.swipeResults.push({
        card: CONFIG.swipeCards[state.currentCard],
        reaction: reaction
    });
    
    setTimeout(() => {
        if (state.currentCard < CONFIG.swipeCards.length - 1) {
            state.currentCard++;
            renderScreen();
        } else {
            screenWrapper.innerHTML = getAnalyzingScreen();
            const loadingInterval = startLoadingAnimation();
            setTimeout(() => {
                clearInterval(loadingInterval);
                state.currentScreen = SCREENS.ANALYSIS;
                renderScreen();
            }, 3000);
        }
    }, 300);
}

function handleYes(answer) {
    state.finalAnswer = answer;
    collectAndSendData(answer);
    transitionTo(SCREENS.FINALE);
}

function handleSecretNo() {
    const errorEl = document.getElementById('ask-error');
    errorEl.classList.remove('hidden');
    setTimeout(() => errorEl.classList.add('hidden'), 2000);
}

// ================================
// INITIALIZE
// ================================
renderScreen();
