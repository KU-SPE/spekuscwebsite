/* =============================================================
   PETROBOWL.JS
   SPEKUSC Petrobowl Game — Complete Game Logic
   
   Architecture:
   ─────────────────────────────────────────────────────────────
   STATE          — single source of truth object
   CONFIG         — all constants (timer, scoring, etc.)
   CATEGORIES     — badge metadata per category string
   INIT           — page load setup
   HERO           — hero section: stats, mode selector
   GAME           — core game flow: start, question, answer, next
   TIMER          — 20s countdown, SVG ring animation
   SCORING        — base + speed + streak + penalty calculation
   POPUPS         — floating score number animations
   RESULTS        — results screen, SVG ring, review panel
   STORAGE        — localStorage read/write helpers
   UTILS          — shuffle, DOM helpers
   ============================================================= */


/* =============================================================
   CONFIG — all magic numbers in one place
   ============================================================= */
const CONFIG = {
    QUESTIONS_PER_ROUND:  10,       // questions drawn per game
    TIMER_SECONDS:        20,       // countdown per question
    TIMER_CIRCUMFERENCE:  163.4,    // 2π × r=26 (small timer SVG)
    RING_CIRCUMFERENCE:   326.7,    // 2π × r=52 (results ring SVG)

    // Scoring
    BASE_POINTS:          100,      // correct answer base
    SPEED_MAX_BONUS:      50,       // max bonus for instant answer
    PENALTY_POINTS:       50,       // deducted on wrong in Challenge
    STREAK_3_BONUS:       25,       // streak of 3
    STREAK_5_BONUS:       50,       // streak of 5
    STREAK_10_BONUS:      100,      // perfect streak

    // localStorage keys
    LS_BEST_SCORE:        'petrobowl_bestScore',
    LS_BEST_STREAK:       'petrobowl_bestStreak',
    LS_GAMES_PLAYED:      'petrobowl_gamesPlayed',
    LS_CORRECT_TOTAL:     'petrobowl_correctTotal',
};


/* =============================================================
   CATEGORIES — icon + label for each category string
   ============================================================= */
const CATEGORIES = {
    reservoir:      { icon: '⚙️',  label: 'Reservoir Eng.' },
    drilling:       { icon: '🔩',  label: 'Drilling' },
    production:     { icon: '📊',  label: 'Production' },
    geoscience:     { icon: '🌍',  label: 'Geoscience' },
    business:       { icon: '💼',  label: 'Industry & Business' },
    history:        { icon: '📜',  label: 'History' },
    sustainability: { icon: '🌱',  label: 'Sustainability' },
    general:        { icon: '🔬',  label: 'General Tech' },
};


/* =============================================================
   STATE — single mutable object, reset on each new game
   ============================================================= */
let state = {};

function resetState() {
    state = {
        mode:           'practice',     // 'practice' | 'challenge'
        questions:      [],             // 10 shuffled questions for this round
        currentIndex:   -1,            // which question we're on (0-based)
        score:          0,             // running point total
        correctCount:   0,             // number right
        wrongCount:     0,             // number wrong
        streak:         0,             // current consecutive correct streak
        bestStreak:     0,             // highest streak this round
        challengesLeft: 2,             // appeal uses remaining (Challenge mode)
        challengesUsed: 0,             // how many used this round
        answered:       false,         // has user answered the current question
        timerInterval:  null,          // setInterval handle
        timerRemaining: 0,             // seconds left on current question
        answerLog:      [],            // array of per-question result objects
        answerTimes:    [],            // time taken per correct answer (seconds)
        fastestTime:    null,          // quickest correct answer (seconds)
    };
}


/* =============================================================
   COMMENT ARRAYS — Mulin's original flavour text
   ============================================================= */
const topPetroEngComments = [
    "Flawless calculation — reservoir genius detected.",
    "Drilled straight through that one. Clean hit!",
    "Pressure's high, but so's your IQ.",
    "You've got the flow — steady and smooth.",
    "Perfect equilibrium — just like a balanced well.",
    "Your accuracy's tighter than casing tolerances.",
    "This is why engineers don't guess — they model.",
    "You handled that like a seasoned field operator.",
    "A+ on precision, reservoir whisperer.",
    "Your data fits better than a PVT curve.",
    "Running on pure intellect — no artificial lift needed.",
    "You cracked that problem like a pressure valve.",
    "Optimization mode: ON. Keep the streak alive.",
    "You're producing brilliance at peak rate.",
    "Simulation perfect. Next case ready?",
];

const aboveAveragePetroEngComments = [
    "You're just a few psi away from perfection.",
    "Almost stable flow — tune your parameters and retry.",
    "Solid analysis — refine the pressure drop next time.",
    "You've got the fundamentals down. Time to optimize.",
    "Great estimate — tighten your model calibration.",
    "Good permeability, but porosity could improve!",
    "So close — just needs another iteration.",
    "You're logging progress like a true engineer.",
    "Strong formation, minor data loss — try again.",
    "Solid potential energy — convert it to accuracy.",
    "You've mapped the reservoir; now master the flow.",
    "Almost reached steady state — push once more.",
    "You're producing results — minimize uncertainty next run.",
    "Your theory's solid, just a bit of fine-tuning needed.",
    "Next attempt could be your discovery well.",
];

const belowAveragePetroEngComments = [
    "Looks like a dry well — time to drill deeper!",
    "That answer hit a fault line — try another direction.",
    "Pressure dropped too soon — pump it up again!",
    "Don't shut in yet; the reservoir's got more to give.",
    "Even the best fields start with exploration — keep going.",
    "You're still in the seismic phase — refine your data!",
    "Bit stuck in the mud? Adjust your weight on bit and retry.",
    "Every failed test builds a stronger model — run it again.",
    "It's just noise in the data — filter and retry.",
    "Missed target depth — but you're drilling in the right zone.",
    "Don't abandon the well yet; potential's still high.",
    "The equation didn't balance — time for a recalibration.",
    "No flow yet — open your mind's choke valve.",
    "Keep iterating — real engineers never hit TD on the first run.",
    "That's not a failure, it's just formation testing.",
];


/* =============================================================
   DOM REFERENCES — cached once on load
   ============================================================= */
const DOM = {};

function cacheDom() {
    // Sections
    DOM.hero         = document.getElementById('pbHero');
    DOM.arena        = document.getElementById('pbArena');
    DOM.results      = document.getElementById('pbResults');
    DOM.reviewPanel  = document.getElementById('reviewPanel');

    // Hero
    DOM.heroScore    = document.getElementById('heroStatScore');
    DOM.heroStreak   = document.getElementById('heroStatStreak');
    DOM.heroGames    = document.getElementById('heroStatGames');
    DOM.modePractice = document.getElementById('modePractice');
    DOM.modeChallenge= document.getElementById('modeChallenge');
    DOM.startBtn     = document.getElementById('startBtn');

    // HUD
    DOM.hudQNum      = document.getElementById('hudQNum');
    DOM.hudModeBadge = document.getElementById('hudModeBadge');
    DOM.streakDisplay= document.getElementById('streakDisplay');
    DOM.streakCount  = document.getElementById('streakCount');
    DOM.hudScore     = document.getElementById('hudScore');
    DOM.challengeBtn = document.getElementById('challengeBtn');
    DOM.challengeLeft= document.getElementById('challengeLeft');
    DOM.quitBtn      = document.getElementById('quitBtn');
    DOM.progressBar  = document.getElementById('progressBar');

    // Question card
    DOM.questionCard = document.getElementById('questionCard');
    DOM.timerRing    = document.getElementById('timerRing');
    DOM.timerNum     = document.getElementById('timerNum');
    DOM.categoryIcon = document.getElementById('categoryIcon');
    DOM.categoryLabel= document.getElementById('categoryLabel');
    DOM.difficultyBadge = document.getElementById('difficultyBadge');
    DOM.questionText = document.getElementById('questionText');
    DOM.answersGrid  = document.getElementById('answersGrid');
    DOM.nextBtn      = document.getElementById('nextBtn');

    // Popup container
    DOM.popupContainer = document.getElementById('popupContainer');

    // Results
    DOM.scoreRingFill= document.getElementById('scoreRingFill');
    DOM.resultPct    = document.getElementById('resultPct');
    DOM.resultPts    = document.getElementById('resultPts');
    DOM.resultStars  = document.getElementById('resultStars');
    DOM.resultTier   = document.getElementById('resultTier');
    DOM.resultComment= document.getElementById('resultComment');
    DOM.rsCorrect    = document.getElementById('rsCorrect');
    DOM.rsWrong      = document.getElementById('rsWrong');
    DOM.rsBestStreak = document.getElementById('rsBestStreak');
    DOM.rsFastest    = document.getElementById('rsFastest');
    DOM.rsChallenges = document.getElementById('rsChallenges');
    DOM.rsAvgSpeed   = document.getElementById('rsAvgSpeed');
    DOM.playAgainBtn = document.getElementById('playAgainBtn');
    DOM.reviewBtn    = document.getElementById('reviewBtn');
    DOM.reviewList   = document.getElementById('reviewList');
    DOM.closeReviewBtn = document.getElementById('closeReviewBtn');
}


/* =============================================================
   INIT — runs on DOMContentLoaded
   ============================================================= */
document.addEventListener('DOMContentLoaded', () => {
    cacheDom();
    initHero();
    initNav();
});


/* =============================================================
   HERO — setup mode selector, display stats, start button
   ============================================================= */
function initHero() {
    // Load and display persistent stats from localStorage
    displayHeroStats();

    // Mode selector buttons
    DOM.modePractice.addEventListener('click',   () => selectMode('practice'));
    DOM.modeChallenge.addEventListener('click',  () => selectMode('challenge'));

    // Start button
    DOM.startBtn.addEventListener('click', startGame);
}

/**
 * Reads localStorage and updates the hero stat chips.
 */
function displayHeroStats() {
    DOM.heroScore.textContent  = storage.get(CONFIG.LS_BEST_SCORE)  || 0;
    DOM.heroStreak.textContent = storage.get(CONFIG.LS_BEST_STREAK) || 0;
    DOM.heroGames.textContent  = storage.get(CONFIG.LS_GAMES_PLAYED) || 0;
}

/**
 * Toggles the active mode button and stores the choice in state.
 * @param {'practice'|'challenge'} mode
 */
function selectMode(mode) {
    state.mode = mode;

    // Update button active classes
    DOM.modePractice.classList.toggle('active',   mode === 'practice');
    DOM.modeChallenge.classList.toggle('active',  mode === 'challenge');
}


/* =============================================================
   GAME — core flow
   ============================================================= */

/**
 * Kick off a new game session:
 * 1. Reset state
 * 2. Draw 10 random non-repeating questions
 * 3. Hide hero, show arena
 * 4. Load first question
 */
function startGame() {
    resetState();

    // Draw 10 unique questions from the pool
    // Uses Fisher-Yates partial shuffle for true randomness
    state.questions = drawQuestions(CONFIG.QUESTIONS_PER_ROUND);

    // Configure HUD for selected mode
    const isChallenge = state.mode === 'challenge';
    DOM.hudModeBadge.textContent = isChallenge ? 'CHALLENGE' : 'PRACTICE';
    DOM.hudModeBadge.classList.toggle('pb-mode-badge--challenge', isChallenge);

    // Show challenge (appeal) button in Challenge mode only
    DOM.challengeBtn.hidden = !isChallenge;

    // Transition: hero → arena
    DOM.hero.style.display  = 'none';
    DOM.results.hidden      = true;
    DOM.arena.classList.add('pb-arena--active');

    // Load question 0
    loadQuestion();
}

/**
 * Draw `count` unique questions from the global `questions` array.
 * Uses partial Fisher-Yates shuffle on a copy — O(n) and unbiased.
 * @param {number} count
 * @returns {Array} shuffled subset
 */
function drawQuestions(count) {
    // Guard: if fewer questions than needed, use all of them
    const pool = [...questions];                // clone so we don't mutate original
    const draw = Math.min(count, pool.length);
    const result = [];

    for (let i = 0; i < draw; i++) {
        // Pick a random index from remaining pool
        const randIdx = Math.floor(Math.random() * (pool.length - i)) + i;
        // Swap into position i
        [pool[i], pool[randIdx]] = [pool[randIdx], pool[i]];
        result.push(pool[i]);
    }
    return result;
}

/**
 * Load the next question into the card UI.
 * Increments currentIndex, updates HUD, renders question + answers.
 */
function loadQuestion() {
    state.currentIndex++;
    state.answered = false;

    const q = state.questions[state.currentIndex];

    // Update HUD
    DOM.hudQNum.textContent = state.currentIndex + 1;
    DOM.hudScore.textContent = state.score;
    updateProgressBar();
    updateStreakDisplay();
    updateChallengeBtn();

    // Update category badge
    const cat = CATEGORIES[q.category] || CATEGORIES.general;
    DOM.categoryIcon.textContent  = cat.icon;
    DOM.categoryLabel.textContent = cat.label;

    // Update difficulty pips
    renderDifficultyPips(q.difficulty);

    // Update question text
    DOM.questionText.textContent = q.question;

    // Shuffle answers for this question — so correct answer isn't always same slot
    const shuffledAnswers = shuffleArray([...q.answers]);

    // Render answer buttons with staggered animation delay
    DOM.answersGrid.innerHTML = '';
    const labels = ['A', 'B', 'C', 'D'];

    shuffledAnswers.forEach((answerText, idx) => {
        const btn = document.createElement('button');
        btn.classList.add('pb-answer-btn');
        btn.style.animationDelay = `${idx * 80}ms`;     // stagger entrance

        // Label span (A / B / C / D)
        const labelSpan = document.createElement('span');
        labelSpan.classList.add('pb-answer-label');
        labelSpan.textContent = labels[idx];

        btn.appendChild(labelSpan);
        btn.appendChild(document.createTextNode(answerText));

        // Click handler — passes the button element and the answer text
        btn.addEventListener('click', () => handleAnswer(btn, answerText, q));

        DOM.answersGrid.appendChild(btn);
    });

    // Hide next button until answer is selected
    DOM.nextBtn.hidden = true;

    // Reset and start timer
    startTimer();
}

/**
 * Handle a user clicking an answer button.
 * @param {HTMLButtonElement} clickedBtn - the button element clicked
 * @param {string} selectedAnswer         - the text of the selected answer
 * @param {object} q                      - the current question object
 */
function handleAnswer(clickedBtn, selectedAnswer, q) {
    // Prevent double-answering
    if (state.answered) return;
    state.answered = true;

    // Stop the timer — record time taken
    const timeTaken = CONFIG.TIMER_SECONDS - state.timerRemaining;
    stopTimer();

    // Disable all answer buttons
    const allBtns = DOM.answersGrid.querySelectorAll('.pb-answer-btn');
    allBtns.forEach(btn => { btn.disabled = true; });

    // Trim both sides to handle any whitespace from template literals
    const isCorrect = selectedAnswer.trim() === q.correct_answer.trim();

    if (isCorrect) {
        // ── CORRECT ──────────────────────────────────────────
        clickedBtn.classList.add('pb-answer-btn--correct');

        // Calculate score for this question
        const { base, speedBonus, streakBonus, total } = calculateScore(timeTaken);

        state.score       += total;
        state.correctCount++;
        state.streak++;
        state.bestStreak   = Math.max(state.bestStreak, state.streak);
        state.answerTimes.push(timeTaken);

        // Track fastest
        if (state.fastestTime === null || timeTaken < state.fastestTime) {
            state.fastestTime = timeTaken;
        }

        // Floating popup
        const popupText = speedBonus > 0 ? `+${total} ⚡` : `+${total}`;
        const popupColour = speedBonus > 0 ? 'gold' : 'white';
        spawnPopup(clickedBtn, popupText, popupColour);

        // Streak bonus popup (separate if applicable)
        if (streakBonus > 0) {
            setTimeout(() => {
                spawnPopup(clickedBtn, `+${streakBonus} 🔥 STREAK`, 'streak');
            }, 200);
        }

        // Update live score display
        DOM.hudScore.textContent = state.score;
        updateStreakDisplay();

        // Log this answer
        state.answerLog.push({
            question:       q.question,
            correct:        q.correct_answer,
            selected:       selectedAnswer,
            result:         'correct',
            timeTaken:      timeTaken,
        });

    } else {
        // ── WRONG ────────────────────────────────────────────
        clickedBtn.classList.add('pb-answer-btn--wrong');

        // Reveal the correct answer in green
        allBtns.forEach(btn => {
            // The button whose text content (excluding the label span) matches
            const btnText = btn.childNodes[1]?.textContent?.trim() || btn.textContent.replace(/^[ABCD]/, '').trim();
            if (btnText === q.correct_answer.trim()) {
                btn.classList.add('pb-answer-btn--correct');
            }
        });

        // Penalty in Challenge mode
        if (state.mode === 'challenge') {
            state.score = Math.max(0, state.score - CONFIG.PENALTY_POINTS);
            DOM.hudScore.textContent = state.score;
            spawnPopup(clickedBtn, `-${CONFIG.PENALTY_POINTS}`, 'red');
        }

        // Break streak
        state.streak = 0;
        state.wrongCount++;
        updateStreakDisplay();

        state.answerLog.push({
            question:       q.question,
            correct:        q.correct_answer,
            selected:       selectedAnswer,
            result:         'wrong',
            timeTaken:      timeTaken,
        });
    }

    // Show next button (or end game if last question)
    if (state.currentIndex + 1 >= state.questions.length) {
        // Last question — next button says "See Results"
        DOM.nextBtn.innerHTML = 'See Results <i class="fas fa-trophy"></i>';
        DOM.nextBtn.hidden = false;
        DOM.nextBtn.addEventListener('click', endGame, { once: true });
    } else {
        DOM.nextBtn.hidden = false;
        DOM.nextBtn.innerHTML = 'Next Question <i class="fas fa-arrow-right"></i>';
        DOM.nextBtn.addEventListener('click', goToNextQuestion, { once: true });
    }
}

/**
 * Advance to the next question — triggers card slide-out/in animation.
 */
function goToNextQuestion() {
    // Animate card out
    DOM.questionCard.classList.add('pb-card--exit');

    setTimeout(() => {
        DOM.questionCard.classList.remove('pb-card--exit');
        loadQuestion();
    }, 300);     // matches pbCardSlideOut duration
}

/**
 * Handle Challenge button click — skip question without penalty.
 * Only available in Challenge mode with challenges remaining.
 */
function setupChallengeBtn() {
    DOM.challengeBtn.addEventListener('click', () => {
        if (state.mode !== 'challenge') return;
        if (state.challengesLeft <= 0) return;
        if (state.answered) return;      // can't challenge after answering

        // Stop timer
        stopTimer();
        state.answered = true;
        state.challengesLeft--;
        state.challengesUsed++;

        // Log as challenged
        const q = state.questions[state.currentIndex];
        state.answerLog.push({
            question:   q.question,
            correct:    q.correct_answer,
            selected:   null,
            result:     'challenged',
            timeTaken:  CONFIG.TIMER_SECONDS - state.timerRemaining,
        });

        // Update button UI
        updateChallengeBtn();

        // Show banner
        showChallengeBanner();

        // Disable answer buttons
        DOM.answersGrid.querySelectorAll('.pb-answer-btn').forEach(btn => {
            btn.disabled = true;
        });

        // Show next / results button
        if (state.currentIndex + 1 >= state.questions.length) {
            DOM.nextBtn.innerHTML = 'See Results <i class="fas fa-trophy"></i>';
            DOM.nextBtn.hidden = false;
            DOM.nextBtn.addEventListener('click', endGame, { once: true });
        } else {
            DOM.nextBtn.hidden = false;
            DOM.nextBtn.innerHTML = 'Next Question <i class="fas fa-arrow-right"></i>';
            DOM.nextBtn.addEventListener('click', goToNextQuestion, { once: true });
        }
    });
}

/**
 * Display the "Challenge Used" banner briefly.
 */
function showChallengeBanner() {
    const remaining = state.challengesLeft;
    const msg = remaining > 0
        ? `⚑ Challenge used! ${remaining} remaining`
        : `⚑ Challenge used! No challenges remaining`;

    const banner = document.createElement('div');
    banner.classList.add('pb-challenge-banner');
    banner.textContent = msg;
    document.body.appendChild(banner);

    // Remove after animation completes (2s)
    setTimeout(() => banner.remove(), 2100);
}

/**
 * Quit game — returns to hero screen.
 */
function setupQuitBtn() {
    DOM.quitBtn.addEventListener('click', () => {
        if (!confirm('Quit the current game? Your progress will be lost.')) return;
        stopTimer();
        showHero();
    });
}

/**
 * Show hero section, hide arena and results.
 */
function showHero() {
    DOM.arena.classList.remove('pb-arena--active');
    DOM.results.hidden = true;
    DOM.hero.style.display = '';
    displayHeroStats();
}


/* =============================================================
   TIMER — 20-second countdown with SVG ring animation
   ============================================================= */

/**
 * Start the countdown timer for the current question.
 * Resets the ring and number, then ticks every second.
 */
function startTimer() {
    state.timerRemaining = CONFIG.TIMER_SECONDS;
    updateTimerUI(CONFIG.TIMER_SECONDS);

    state.timerInterval = setInterval(() => {
        state.timerRemaining--;
        updateTimerUI(state.timerRemaining);

        // Time warning: ≤10s → warn colour
        if (state.timerRemaining <= 10) {
            DOM.timerRing.style.stroke = '#f97316';
        }

        // Time danger: ≤5s → danger colour + pulse
        if (state.timerRemaining <= 5) {
            DOM.timerRing.style.stroke = '#ef4444';
            DOM.timerNum.classList.add('pb-timer-num--danger');
        }

        // Time expired
        if (state.timerRemaining <= 0) {
            stopTimer();
            handleTimeExpired();
        }
    }, 1000);
}

/**
 * Stop the timer interval and reset danger styling.
 */
function stopTimer() {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
    DOM.timerNum.classList.remove('pb-timer-num--danger');
    DOM.timerRing.style.stroke = '';    // reset to CSS default
}

/**
 * Update the timer number and SVG ring stroke-dashoffset.
 * @param {number} seconds - seconds remaining
 */
function updateTimerUI(seconds) {
    DOM.timerNum.textContent = seconds;

    // Dashoffset: 0 = full ring, CIRCUMFERENCE = empty ring
    const fraction  = seconds / CONFIG.TIMER_SECONDS;         // 1 → 0
    const offset    = CONFIG.TIMER_CIRCUMFERENCE * (1 - fraction);
    DOM.timerRing.style.strokeDashoffset = offset;
}

/**
 * Timer expired with no answer — auto-advance (Challenge mode behaviour).
 * In Practice mode, same behaviour per Mulin's spec.
 */
function handleTimeExpired() {
    if (state.answered) return;
    state.answered = true;

    // Reveal correct answer
    const q = state.questions[state.currentIndex];
    const allBtns = DOM.answersGrid.querySelectorAll('.pb-answer-btn');
    allBtns.forEach(btn => {
        btn.disabled = true;
        const btnText = btn.childNodes[1]?.textContent?.trim()
            || btn.textContent.replace(/^[ABCD]/, '').trim();
        if (btnText === q.correct_answer.trim()) {
            btn.classList.add('pb-answer-btn--correct');
        }
    });

    // Break streak
    state.streak = 0;
    state.wrongCount++;
    updateStreakDisplay();

    // Time popup
    spawnTimerExpiredPopup();

    // Log
    state.answerLog.push({
        question:   q.question,
        correct:    q.correct_answer,
        selected:   null,
        result:     'timeout',
        timeTaken:  CONFIG.TIMER_SECONDS,
    });

    // Challenge mode penalty
    if (state.mode === 'challenge') {
        state.score = Math.max(0, state.score - CONFIG.PENALTY_POINTS);
        DOM.hudScore.textContent = state.score;
    }

    // Advance after 1.5s
    setTimeout(() => {
        if (state.currentIndex + 1 >= state.questions.length) {
            endGame();
        } else {
            goToNextQuestion();
        }
    }, 1500);
}

/**
 * Spawn a grey "⏱️ TIME!" popup in the centre of the card.
 */
function spawnTimerExpiredPopup() {
    const rect = DOM.questionCard.getBoundingClientRect();
    const popup = document.createElement('div');
    popup.classList.add('pb-popup', 'pb-popup--grey');
    popup.textContent = '⏱️ TIME!';
    popup.style.left = `${rect.left + rect.width / 2 - 40}px`;
    popup.style.top  = `${rect.top + rect.height / 2}px`;
    DOM.popupContainer.appendChild(popup);
    setTimeout(() => popup.remove(), 1400);
}


/* =============================================================
   SCORING — point calculation
   ============================================================= */

/**
 * Calculate points for a correct answer.
 * @param {number} timeTaken - seconds taken to answer
 * @returns {{ base, speedBonus, streakBonus, total }}
 */
function calculateScore(timeTaken) {
    const base = CONFIG.BASE_POINTS;

    // Speed bonus: faster = more points
    // timeRemaining at moment of answer = TIMER_SECONDS - timeTaken
    const timeRemaining = CONFIG.TIMER_SECONDS - timeTaken;
    const speedBonus = Math.floor((timeRemaining / CONFIG.TIMER_SECONDS) * CONFIG.SPEED_MAX_BONUS);

    // Streak bonus: applied AFTER incrementing streak
    const newStreak = state.streak + 1;     // peek at what streak will be
    let streakBonus = 0;
    if (newStreak >= 10)      streakBonus = CONFIG.STREAK_10_BONUS;
    else if (newStreak >= 5)  streakBonus = CONFIG.STREAK_5_BONUS;
    else if (newStreak >= 3)  streakBonus = CONFIG.STREAK_3_BONUS;

    const total = base + speedBonus + streakBonus;
    return { base, speedBonus, streakBonus, total };
}


/* =============================================================
   POPUPS — floating score numbers
   ============================================================= */

/**
 * Spawn a floating score popup at the position of a clicked button.
 * @param {HTMLElement} anchorEl   - the button to spawn near
 * @param {string}      text       - popup text e.g. "+150 ⚡"
 * @param {string}      colourKey  - 'gold' | 'white' | 'red' | 'streak' | 'grey'
 */
function spawnPopup(anchorEl, text, colourKey) {
    const rect   = anchorEl.getBoundingClientRect();
    const popup  = document.createElement('div');
    popup.classList.add('pb-popup', `pb-popup--${colourKey}`);
    popup.textContent = text;

    // Position at the centre-top of the clicked button
    popup.style.left = `${rect.left + rect.width / 2 - 30}px`;
    popup.style.top  = `${rect.top - 10}px`;

    DOM.popupContainer.appendChild(popup);

    // Remove from DOM after animation (1.3s)
    setTimeout(() => popup.remove(), 1400);
}


/* =============================================================
   HUD HELPERS
   ============================================================= */

/**
 * Update the progress bar width based on current question index.
 */
function updateProgressBar() {
    const pct = ((state.currentIndex) / CONFIG.QUESTIONS_PER_ROUND) * 100;
    DOM.progressBar.style.width = `${pct}%`;
}

/**
 * Show or hide the streak display, update the count.
 */
function updateStreakDisplay() {
    if (state.streak >= 2) {
        DOM.streakDisplay.hidden  = false;
        DOM.streakCount.textContent = state.streak;
    } else {
        DOM.streakDisplay.hidden  = true;
    }
}

/**
 * Update the challenge button count display.
 */
function updateChallengeBtn() {
    if (state.mode !== 'challenge') return;
    DOM.challengeLeft.textContent = state.challengesLeft;
    DOM.challengeBtn.disabled     = state.challengesLeft <= 0;
}

/**
 * Render the 3 difficulty pips based on difficulty string.
 * easy=1 pip, medium=2 pips, hard=3 pips
 * @param {'easy'|'medium'|'hard'} difficulty
 */
function renderDifficultyPips(difficulty) {
    const pips  = DOM.difficultyBadge.querySelectorAll('.pip');
    const count = difficulty === 'hard' ? 3 : difficulty === 'medium' ? 2 : 1;
    pips.forEach((pip, i) => {
        pip.classList.toggle('active', i < count);
    });
}


/* =============================================================
   RESULTS SCREEN
   ============================================================= */

/**
 * End the game: update localStorage, show results screen.
 */
function endGame() {
    stopTimer();

    // Update progress bar to 100%
    DOM.progressBar.style.width = '100%';

    // ── Persist best records to localStorage ──
    const prevBestScore  = parseInt(storage.get(CONFIG.LS_BEST_SCORE)  || 0);
    const prevBestStreak = parseInt(storage.get(CONFIG.LS_BEST_STREAK) || 0);
    const prevGames      = parseInt(storage.get(CONFIG.LS_GAMES_PLAYED) || 0);
    const prevCorrect    = parseInt(storage.get(CONFIG.LS_CORRECT_TOTAL) || 0);

    if (state.score > prevBestScore)         storage.set(CONFIG.LS_BEST_SCORE,    state.score);
    if (state.bestStreak > prevBestStreak)   storage.set(CONFIG.LS_BEST_STREAK,   state.bestStreak);
    storage.set(CONFIG.LS_GAMES_PLAYED,  prevGames + 1);
    storage.set(CONFIG.LS_CORRECT_TOTAL, prevCorrect + state.correctCount);

    // ── Transition: hide arena, show results ──
    DOM.arena.classList.remove('pb-arena--active');
    DOM.results.hidden = false;

    // ── Populate results card ──
    renderResults();
}

/**
 * Populate all elements of the results screen.
 */
function renderResults() {
    const maxScore = CONFIG.QUESTIONS_PER_ROUND *
        (CONFIG.BASE_POINTS + CONFIG.SPEED_MAX_BONUS + CONFIG.STREAK_10_BONUS);
    const pct      = Math.round((state.score / maxScore) * 100);

    // Score ring animation — delay 100ms to allow CSS transition
    setTimeout(() => {
        const offset = CONFIG.RING_CIRCUMFERENCE * (1 - pct / 100);
        DOM.scoreRingFill.style.strokeDashoffset = offset;
    }, 100);

    // Percentage and points
    DOM.resultPct.textContent = `${pct}%`;
    DOM.resultPts.textContent = `${state.score.toLocaleString()} pts`;

    // Star rating
    renderStars(pct);

    // Tier and comment
    const { tier, comments } = getTierData(pct);
    DOM.resultTier.textContent    = tier;
    DOM.resultComment.textContent = comments[Math.floor(Math.random() * comments.length)];

    // Stat boxes
    DOM.rsCorrect.textContent    = `${state.correctCount}/${CONFIG.QUESTIONS_PER_ROUND}`;
    DOM.rsWrong.textContent      = `${state.wrongCount}/${CONFIG.QUESTIONS_PER_ROUND}`;
    DOM.rsBestStreak.textContent = `${state.bestStreak}×`;
    DOM.rsChallenges.textContent = `${state.challengesUsed}/2`;

    // Fastest answer
    if (state.fastestTime !== null) {
        DOM.rsFastest.textContent = `${state.fastestTime.toFixed(1)}s`;
    } else {
        DOM.rsFastest.textContent = '—';
    }

    // Average speed (correct answers only)
    if (state.answerTimes.length > 0) {
        const avg = state.answerTimes.reduce((a, b) => a + b, 0) / state.answerTimes.length;
        DOM.rsAvgSpeed.textContent = `${avg.toFixed(1)}s`;
    } else {
        DOM.rsAvgSpeed.textContent = '—';
    }

    // Wire up action buttons
    DOM.playAgainBtn.onclick = () => {
        DOM.results.hidden  = true;
        DOM.reviewPanel.hidden = true;
        DOM.hero.style.display = '';
        displayHeroStats();
    };

    DOM.reviewBtn.onclick = () => {
        DOM.reviewPanel.hidden = false;
        renderReviewPanel();
        DOM.reviewPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    DOM.closeReviewBtn.onclick = () => {
        DOM.reviewPanel.hidden = true;
    };
}

/**
 * Fill star icons based on percentage.
 * @param {number} pct - score percentage 0–100
 */
function renderStars(pct) {
    const starCount = pct >= 90 ? 5
                    : pct >= 70 ? 4
                    : pct >= 50 ? 3
                    : pct >= 30 ? 2
                    : 1;

    const stars = DOM.resultStars.querySelectorAll('i');
    stars.forEach((star, i) => {
        // Stagger the star fill animation
        setTimeout(() => {
            star.classList.toggle('filled', i < starCount);
        }, i * 120);
    });
}

/**
 * Get the tier label and comment array for a given score percentage.
 * @param {number} pct
 * @returns {{ tier: string, comments: string[] }}
 */
function getTierData(pct) {
    if (pct >= 90) return { tier: '🏆 Petrobowl Champion',   comments: topPetroEngComments };
    if (pct >= 70) return { tier: '⚡ Petrobowl Ready',       comments: aboveAveragePetroEngComments };
    if (pct >= 50) return { tier: '📈 Field Engineer',        comments: aboveAveragePetroEngComments };
    if (pct >= 30) return { tier: '🔍 Still Exploring',       comments: belowAveragePetroEngComments };
    return              { tier: '🌱 Wildcatter',              comments: belowAveragePetroEngComments };
}

/**
 * Render the answer review list below the results card.
 */
function renderReviewPanel() {
    DOM.reviewList.innerHTML = '';

    state.answerLog.forEach((entry, idx) => {
        const item = document.createElement('div');
        item.classList.add('pb-review-item');

        // Question text
        const qText = document.createElement('p');
        qText.classList.add('pb-review-q');
        qText.textContent = `${idx + 1}. ${entry.question}`;
        item.appendChild(qText);

        // Meta row
        const meta = document.createElement('div');
        meta.classList.add('pb-review-meta');

        // Result badge
        const badge = document.createElement('span');
        badge.classList.add('pb-review-your');

        if (entry.result === 'correct') {
            badge.classList.add('pb-review-your--correct');
            badge.textContent = `✅ ${entry.selected}`;
        } else if (entry.result === 'wrong') {
            badge.classList.add('pb-review-your--wrong');
            badge.textContent = `❌ ${entry.selected}`;
        } else if (entry.result === 'challenged') {
            badge.classList.add('pb-review-your--challenged');
            badge.textContent = `⚑ Challenged — skipped`;
        } else if (entry.result === 'timeout') {
            badge.classList.add('pb-review-your--timeout');
            badge.textContent = `⏱️ Time expired`;
        }

        meta.appendChild(badge);

        // Correct answer (shown for wrong/timeout/challenged)
        if (entry.result !== 'correct') {
            const correctAns = document.createElement('span');
            correctAns.classList.add('pb-review-correct-ans');
            correctAns.textContent = `Correct: ${entry.correct}`;
            meta.appendChild(correctAns);
        }

        item.appendChild(meta);
        DOM.reviewList.appendChild(item);
    });
}


/* =============================================================
   STORAGE — localStorage helpers
   ============================================================= */
const storage = {
    get(key) {
        try { return localStorage.getItem(key); }
        catch { return null; }
    },
    set(key, value) {
        try { localStorage.setItem(key, value); }
        catch { /* silently fail if storage is unavailable */ }
    },
};


/* =============================================================
   UTILS — pure helper functions
   ============================================================= */

/**
 * Fisher-Yates shuffle — returns a new shuffled array.
 * @param {Array} arr
 * @returns {Array}
 */
function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}


/* =============================================================
   NAV — mobile hamburger (mirrors main site nav behaviour)
   ============================================================= */
function initNav() {
    const navBar       = document.getElementById('nav-bar');
    const hamburger    = document.getElementById('nav-hamburger');
    const closeBtn     = document.getElementById('nav-close');
    const overlay      = document.getElementById('nav-overlay');

    // Guard — if any element missing, bail silently
    if (!navBar || !hamburger || !overlay) return;

    // Open drawer
    hamburger.addEventListener('click', () => {
        navBar.classList.add('open');
        overlay.classList.add('active');
    });

    // Close via X button
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            navBar.classList.remove('open');
            overlay.classList.remove('active');
        });
    }

    // Close via overlay tap
    overlay.addEventListener('click', () => {
        navBar.classList.remove('open');
        overlay.classList.remove('active');
    });

    // Leadership dropdown toggle
    document.querySelectorAll('.has-dropdown').forEach(item => {
        const link = item.querySelector('.nav-link');
        if (!link) return;
        link.addEventListener('click', e => {
            // Only intercept on desktop where href goes nowhere useful
            e.preventDefault();
            item.classList.toggle('open');
            const dropdown = item.querySelector('.dropdown');
            if (dropdown) dropdown.classList.toggle('open');
        });
    });
}


/* =============================================================
   WIRE UP BUTTONS THAT NEED EVENT LISTENERS ONCE
   (challenge btn + quit btn set up after DOM is cached)
   ============================================================= */
document.addEventListener('DOMContentLoaded', () => {
    setupChallengeBtn();
    setupQuitBtn();
});
