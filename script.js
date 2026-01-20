
// ==========================================
// CONSTANTS & DATA
// ==========================================

const TRANSLATIONS = {
    ar: {
        title: "نظام اختبارات TOFAS البرمجي",
        selectLang: "اختر لغة الاختبار",
        start: "ابدأ الاختبار",
        studentName: "اسم الطالب الثلاثي",
        placeholderName: "أدخل اسمك هنا...",
        info: "يتكون الاختبار من 20 سؤالاً تغطي أساسيات البرمجة والمنطق.",
        timer: "الوقت المتبقي",
        next: "التالي",
        prev: "السابق",
        finish: "إنهاء الاختبار",
        score: "درجتك النهائية",
        resultReview: "مراجعة الإجابات",
        correct: "إجابة صحيحة",
        incorrect: "إجابة خاطئة",
        yourAnswer: "إجابتك",
        correctAnswer: "الإجابة الصحيحة",
        footerName: "م/ محمد صلاح",
        whatsapp: "01283406313"
    },
    en: {
        title: "TOFAS Programming Test System",
        selectLang: "Select Test Language",
        start: "Start Test",
        studentName: "Full Student Name",
        placeholderName: "Enter your name here...",
        info: "The test consists of 20 questions covering programming logic basics.",
        timer: "Time Remaining",
        next: "Next",
        prev: "Previous",
        finish: "Finish Test",
        score: "Your Final Score",
        resultReview: "Answer Review",
        correct: "Correct",
        incorrect: "Incorrect",
        yourAnswer: "Your Answer",
        correctAnswer: "Correct Answer",
        footerName: "Eng. Mohamed Salah",
        whatsapp: "+201283406313"
    }
};

// QUESTION_BANK is now loaded from questions.js
// access global variable `questions`


// ==========================================
// STATE
// ==========================================
let state = {
    language: 'ar',
    isDark: false,
    currentStep: 'language', // language, login, quiz, result
    studentName: '',
    questions: [],
    correctAnswers: [], // To store correct indexes for the session
    userAnswers: {}, // { questionId: selectedIndex }
    startTime: null,
    timeLeft: 30 * 60,
    timerInterval: null,
    cheatWarnings: 0,
    showWarning: false
};

// ==========================================
// DOM ELEMENTS
// ==========================================
const app = document.getElementById('app');
const views = {
    language: document.getElementById('view-language'),
    login: document.getElementById('view-login'),
    quiz: document.getElementById('view-quiz'),
    result: document.getElementById('view-result')
};

// ==========================================
// INIT
// ==========================================
function init() {
    // Theme
    if (localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        state.isDark = true;
        document.documentElement.classList.add('dark');
    }

    // Bind Theme Toggle
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

    // Initial Load Animation
    window.addEventListener('load', () => {
        const loader = document.getElementById('preloader');
        if (loader) {
            gsap.to(loader, {
                opacity: 0,
                duration: 0.3,
                ease: "power2.inOut",
                onComplete: () => loader.remove()
            });

            // Animate elements on the initial view (Language Selection)
            gsap.from("#language-view .group", {
                y: 20,
                opacity: 0,
                duration: 0.3,
                stagger: 0.1,
                delay: 0.2,
                ease: "power2.out"
            });
        }
    });

    // Initialize
    showView('language'); // Changed from 'language-selection' to 'language' to match existing DOM element ID
    updateTexts();
}

function changeQuestion(direction) {
    const q = state.questions[currentQuestionIndex];

    // Validation: Must select an answer before proceeding
    if (direction > 0 && state.userAnswers[q.id] === undefined) {
        const quizContainer = document.getElementById('quiz-questions-container');
        const cardDiv = quizContainer.firstElementChild;

        if (cardDiv) {
            gsap.to(cardDiv, {
                x: [-8, 8, -8, 8, 0], // Shake X (reduced)
                duration: 0.3,
                ease: "power2.inOut"
            });
            // Visual feedback: Red Border Flash
            gsap.to(cardDiv, {
                borderColor: "#EF4444",
                duration: 0.08,
                yoyo: true,
                repeat: 2,
                onComplete: () => {
                    cardDiv.style.borderColor = "";
                }
            });
        }
        return;
    }

    const newIndex = currentQuestionIndex + direction;
    if (newIndex >= 0 && newIndex < state.questions.length) {
        updateQuizPagination(newIndex);
    }
}

function toggleTheme() {
    state.isDark = !state.isDark;
    if (state.isDark) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    }
    const icon = document.querySelector('#theme-toggle i');
    icon.className = `fas ${state.isDark ? 'fa-sun' : 'fa-moon'}`;
}

function showView(viewName) {
    // Hide all
    Object.values(views).forEach(el => {
        if (el) el.classList.add('hidden');
    });
    // Show target
    if (views[viewName]) views[viewName].classList.remove('hidden');

    // Scroll to top
    window.scrollTo(0, 0);
}

function updateTexts() {
    const t = TRANSLATIONS[state.language];
    document.querySelectorAll('[data-t]').forEach(el => {
        const key = el.getAttribute('data-t');
        if (t[key]) el.textContent = t[key];
    });

    // Direction
    document.documentElement.setAttribute('dir', state.language === 'ar' ? 'rtl' : 'ltr');
    document.querySelectorAll('.rtl-switch').forEach(el => {
        if (state.language === 'ar') {
            el.classList.add('rtl');
            el.classList.remove('ltr');
        } else {
            el.classList.add('ltr');
            el.classList.remove('rtl');
        }
    });
}

// ==========================================
// LANGUAGE SELECTION
// ==========================================
function selectLanguage(lang) {
    state.language = lang;
    updateTexts();
    showView('login');
}

// ==========================================
// LOGIN
// ==========================================
function handleLogin(e) {
    e.preventDefault();
    const input = document.getElementById('student-name-input');
    const name = input.value.trim();
    const errorEl = document.getElementById('login-error');

    if (name.split(/\s+/).length < 3) {
        errorEl.textContent = state.language === 'ar' ? 'يرجى إدخال اسمك الثلاثي بشكل صحيح' : 'Please enter your full triple name';
        errorEl.classList.remove('hidden');
        return;
    }

    state.studentName = name;
    startQuiz();
}

// ==========================================
// QUIZ ENGINE
// ==========================================
function startQuiz() {
    // Difficulty Distribution: 7 Easy, 7 Medium, 6 Hard
    const easyQs = questions.filter(q => q.difficulty === 'easy').sort(() => Math.random() - 0.5).slice(0, 7);
    const mediumQs = questions.filter(q => q.difficulty === 'medium').sort(() => Math.random() - 0.5).slice(0, 7);
    const hardQs = questions.filter(q => q.difficulty === 'hard').sort(() => Math.random() - 0.5).slice(0, 6);

    state.questions = [...easyQs, ...mediumQs, ...hardQs];
    state.userAnswers = {};
    state.timeLeft = 30 * 60;
    state.cheatWarnings = 0;

    renderQuiz();
    showView('quiz');

    startTimer();
    startAntiCheat();

    // Go into full screen if possible (optional, maybe annoying)
}

function renderQuiz() {
    const container = document.getElementById('quiz-questions-container');
    container.innerHTML = '';

    state.questions.forEach((q, index) => {
        const t = TRANSLATIONS[state.language];
        const isAnswered = state.userAnswers[q.id] !== undefined;

        // Ensure we support the new object structure from questions.js (options array of objects {code: ...})
        // OR map it to simple array if needed by rendering?
        // Let's adapt rendering to handle the structure.
        // questions.js structure: options: [{code: '...'}, {code: '...'}]
        // old structure: options: { ar: [...], en: [...] }

        // We need to support the new structure.
        // Also text might not be localized in questions.js?
        // questions.js text: "Arabic Text", targetOutput: "..."
        // The user said "Text in Arabic, Output/Console in English".

        // Let's normalize text display.
        const qText = q.text; // Arabic only string?

        const card = document.createElement('div');
        card.className = `bg-white dark:bg-slate-900 rounded-15px p-6 md:p-10 shadow-soft border border-gray-100 dark:border-slate-800 min-h-[400px] md:min-h-[500px] flex flex-col relative overflow-hidden transition-colors mb-10`;
        card.id = `question-card-${q.id}`;

        // Options Access
        const opts = q.options; // Array of objects {code}

        // Options HTML
        let optionsHtml = '';
        opts.forEach((optObj, idx) => {
            const optCode = optObj.code;
            const isSelected = state.userAnswers[q.id] === idx;
            const letter = String.fromCharCode(65 + idx);

            optionsHtml += `
            <button onclick="handleOptionSelect(${q.id}, ${idx})"
              class="p-4 md:p-6 text-start rounded-15px border-2 transition-all duration-300 flex items-center gap-3 md:gap-4 group w-full ${isSelected
                    ? 'border-royal bg-royal text-white shadow-glow transform -translate-y-1'
                    : 'border-gray-50 dark:border-slate-800 bg-gray-50 dark:bg-slate-800 hover:border-royal/30 hover:bg-white dark:hover:bg-slate-700 text-gray-600 dark:text-slate-300'
                }">
              <div class="w-8 h-8 rounded-xl border-2 flex items-center justify-center shrink-0 transition-all duration-300 ${isSelected ? 'bg-white border-white rotate-12' : 'border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-900 group-hover:border-royal/50'}">
                ${isSelected ? '<i class="fas fa-check text-royal font-black"></i>' : `<span class="text-xs font-black text-gray-300 dark:text-slate-600 group-hover:text-royal/50">${letter}</span>`}
              </div>
              <span class="font-bold text-base md:text-lg code-font whitespace-pre-wrap text-left" dir="ltr">${optCode.replace(/</g, "&lt;")}</span>
            </button>
            `;
        });

        card.innerHTML = `
            <div class="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-royal/5 dark:bg-royal/10 rounded-bl-[100px]"></div>
            <h3 class="text-2xl font-black text-gray-800 dark:text-white mb-2 leading-snug relative z-10 w-full text-start">
               ${index + 1}. ${qText}
            </h3>
            <div class="mb-6 relative z-10 w-full text-start text-sm font-bold text-gray-500">
                Target Output: <span class="code-font text-royal bg-royal/10 px-2 py-1 rounded mx-1" dir="ltr">${q.targetOutput}</span>
            </div>
            
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mt-auto relative z-10 w-full">
                ${optionsHtml}
            </div>
        `;

        // Wrap in a hidden div if we want pagination, OR show all?
        // React version showed one by one or list? 
        // "Step" implies logic. `handleNext`, `handlePrev`.
        // The React `QuizInterface` showed ONE question at a time.
        // Let's implement pagination.
    });

    updateQuizPagination(0);
}

let currentQuestionIndex = 0;

function updateQuizPagination(index) {
    currentQuestionIndex = index;
    const quizContainer = document.getElementById('quiz-questions-container');
    const t = TRANSLATIONS[state.language];
    // Clear
    quizContainer.innerHTML = '';

    // Render ONLY current question
    const q = state.questions[currentQuestionIndex];
    if (!q) return;

    // Normalization for the single question render
    const qText = q.text;
    const opts = q.options;

    const card = document.createElement('div');
    card.className = `bg-white dark:bg-slate-900 rounded-15px p-6 md:p-10 shadow-soft border border-gray-100 dark:border-slate-800 flex flex-col relative overflow-hidden transition-colors w-full max-w-4xl mx-auto`;

    // Options logic reuse
    let optionsHtml = '';
    opts.forEach((optObj, idx) => {
        const optCode = optObj.code;
        const isSelected = state.userAnswers[q.id] === idx;
        const letter = String.fromCharCode(65 + idx);

        const safeOpt = optCode.replace(/</g, "&lt;").replace(/>/g, "&gt;");

        optionsHtml += `
        <button onclick="handleOptionSelect(${q.id}, ${idx})"
          class="p-4 md:p-6 text-start rounded-15px border-2 transition-all duration-300 flex items-center gap-3 md:gap-4 group w-full ${isSelected
                ? 'border-royal bg-royal text-white shadow-glow transform -translate-y-1'
                : 'border-gray-50 dark:border-slate-800 bg-gray-50 dark:bg-slate-800 hover:border-royal/30 hover:bg-white dark:hover:bg-slate-700 text-gray-600 dark:text-slate-300'
            }">
          <div class="w-8 h-8 rounded-xl border-2 flex items-center justify-center shrink-0 transition-all duration-300 ${isSelected ? 'bg-white border-white rotate-12' : 'border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-900 group-hover:border-royal/50'}">
            ${isSelected ? '<i class="fas fa-check text-royal font-black"></i>' : `<span class="text-xs font-black text-gray-300 dark:text-slate-600 group-hover:text-royal/50">${letter}</span>`}
          </div>
          <span class="font-bold text-base md:text-lg code-font whitespace-pre-wrap text-left" dir="ltr">${safeOpt}</span>
        </button>
        `;
    });

    card.innerHTML = `
        <div class="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-royal/5 dark:bg-royal/10 rounded-bl-[100px]"></div>
        
        <!-- Progress Bar -->
        <div class="w-full bg-gray-100 dark:bg-slate-800 h-2 rounded-full mb-6 relative overflow-hidden">
            <div id="quiz-progress-bar" class="bg-royal h-full rounded-full transition-all duration-500 ease-out" style="width: 0%"></div>
        </div>

        <div class="flex justify-between items-start mb-8 relative z-10">
            <h3 class="text-xl md:text-2xl font-black text-gray-800 dark:text-white leading-snug w-full text-start">
               <span class="text-royal text-sm block mb-2 font-bold tracking-wider">QUESTION ${currentQuestionIndex + 1} OF ${state.questions.length}</span>
               ${qText}
            </h3>
        </div>
        <div class="mb-6 relative z-10 w-full text-start text-sm font-bold text-gray-500">
            Target Output: <span class="code-font text-royal bg-royal/10 px-2 py-1 rounded mx-1 select-all" dir="ltr">${q.targetOutput}</span>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mt-auto relative z-10 w-full">
            ${optionsHtml}
        </div>
    `;

    // Render Previous/Next Buttons
    const controls = document.createElement('div');
    controls.className = "flex justify-between items-center w-full max-w-4xl mx-auto mt-8";

    // Previous Button
    if (currentQuestionIndex > 0) {
        controls.innerHTML += `
            <button onclick="changeQuestion(-1)" class="px-6 py-3 rounded-xl border-2 border-gray-200 dark:border-slate-700 text-gray-600 dark:text-slate-300 font-bold hover:border-royal hover:text-royal transition-all active:scale-95 shadow-sm hover:shadow-md">
                <i class="fas fa-arrow-${state.language === 'ar' ? 'right' : 'left'} mx-2"></i> ${t.prev}
            </button>
        `;
    } else {
        controls.innerHTML += `<div></div>`; // Spacer
    }

    // Next/Finish Button
    const isLast = currentQuestionIndex === state.questions.length - 1;
    controls.innerHTML += `
        <button onclick="${isLast ? 'finishQuiz()' : 'changeQuestion(1)'}" 
            class="px-8 py-3 rounded-xl bg-royal text-white font-bold shadow-soft hover:shadow-glow hover:-translate-y-1 transition-all active:scale-95 text-lg flex items-center">
            ${isLast ? t.finish : t.next} <i class="fas fa-arrow-${state.language === 'ar' ? 'left' : 'right'} mx-2"></i>
        </button>
    `;

    quizContainer.appendChild(card);
    quizContainer.appendChild(controls);

    // No animations - instant display for exam focus

    // Update Progress Bar Width (instant, no delay)
    const progress = ((currentQuestionIndex + 1) / state.questions.length) * 100;
    const bar = document.getElementById('quiz-progress-bar');
    if (bar) bar.style.width = `${progress}%`;
}

function handleOptionSelect(qId, optIdx) {
    state.userAnswers[qId] = optIdx;
    updateQuizPagination(currentQuestionIndex); // Re-render to show selection
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        updateQuizPagination(currentQuestionIndex - 1);
    }
}

// ==========================================
// TIMER & ANTI-CHEAT
// ==========================================
function startTimer() {
    state.timerInterval = setInterval(() => {
        state.timeLeft--;
        if (state.timeLeft <= 0) {
            finishQuiz();
        }
        updateTimerDisplay();
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(state.timeLeft / 60);
    const seconds = state.timeLeft % 60;
    const el = document.getElementById('timer-display');
    if (el) el.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function startAntiCheat() {
    // Visibility
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleBlur);
    document.addEventListener('contextmenu', preventDefault);
    document.addEventListener('keydown', handleKeydown);
}

function stopAntiCheat() {
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    window.removeEventListener('blur', handleBlur);
    document.removeEventListener('contextmenu', preventDefault);
    document.removeEventListener('keydown', handleKeydown);
}

function handleVisibilityChange() {
    if (document.hidden) recordViolation();
}

function handleBlur() {
    recordViolation();
}

function preventDefault(e) {
    e.preventDefault();
}

function handleKeydown(e) {
    if (
        e.key === 'F12' ||
        ((e.ctrlKey || e.metaKey) && ['c', 'v', 'u', 's', 'p', 't', 'n', 'w'].includes(e.key.toLowerCase()))
    ) {
        e.preventDefault();
    }
}

function recordViolation() {
    if (state.currentStep !== 'quiz') return;

    state.cheatWarnings++;
    // Show Warning Overlay
    const warningEl = document.getElementById('cheat-warning');
    warningEl.classList.remove('hidden');

    setTimeout(() => {
        warningEl.classList.add('hidden');
    }, 2000); // reduced time for UX in JS version

    if (state.cheatWarnings >= 3) {
        finishQuiz();
    }
}


// ==========================================
// RESULT
// ==========================================
function finishQuiz() {
    clearInterval(state.timerInterval);
    stopAntiCheat();
    state.currentStep = 'result';

    // Calculate Score
    let correctCount = 0;
    state.questions.forEach(q => {
        // q.correctAnswer in questions.js is index (0-3)
        // correct logic:
        if (state.userAnswers[q.id] === q.correctAnswer) {
            correctCount++;
        }
    });

    const score = (correctCount / state.questions.length) * 100;
    const isPassed = score >= 50;
    const t = TRANSLATIONS[state.language];

    // Render Score
    document.getElementById('score-text').textContent = Math.round(score);
    document.getElementById('score-color-container').className = `rounded-[20px] md:rounded-[30px] p-6 md:p-12 shadow-soft border-4 text-center mb-10 md:mb-16 relative overflow-hidden transition-all duration-700 print:hidden ${getScoreBg(score)}`;
    document.getElementById('score-text').className = `text-7xl md:text-9xl font-black ${getScoreColor(score)} tracking-tighter drop-shadow-sm`;
    document.getElementById('score-percent').className = `text-3xl md:text-4xl font-black ${getScoreColor(score)} mt-4 md:mt-8`;

    document.getElementById('result-student-name').textContent = state.studentName;

    // Buttons
    const downloadBtn = document.getElementById('download-cert-btn');
    if (isPassed) {
        downloadBtn.classList.remove('hidden');
    } else {
        downloadBtn.classList.add('hidden');
    }

    // Certificate Rendering
    if (isPassed) {
        renderCertificate(score);
        document.getElementById('certificate-container').classList.remove('hidden');
    } else {
        document.getElementById('certificate-container').classList.add('hidden');
    }

    // Detailed Review
    renderReview();

    showView('result');
}

function getScoreColor(score) {
    if (score >= 80) return 'text-green-600 dark:text-green-400';
    if (score >= 50) return 'text-amber-500 dark:text-amber-400';
    return 'text-red-500 dark:text-red-400';
}
function getScoreBg(score) {
    if (score >= 80) return 'bg-green-50 dark:bg-green-950/20 border-green-100 dark:border-green-900/30';
    if (score >= 50) return 'bg-amber-50 dark:bg-amber-950/20 border-amber-100 dark:border-amber-900/30';
    return 'bg-red-50 dark:bg-red-950/20 border-red-100 dark:border-red-900/30';
}

function renderReview() {
    const container = document.getElementById('review-container');
    container.innerHTML = '';
    const t = TRANSLATIONS[state.language];

    state.questions.forEach((q, idx) => {
        const userAnswerIndex = state.userAnswers[q.id];
        const isCorrect = userAnswerIndex === q.correctAnswer; // object has correctAnswer

        const card = document.createElement('div');
        card.className = `bg-white dark:bg-slate-900 rounded-15px p-6 md:p-8 border-2 transition-all duration-300 relative overflow-hidden group hover:shadow-soft mb-8 ${isCorrect ? 'border-green-100 dark:border-green-900/30' : 'border-red-100 dark:border-red-900/30'}`;

        // Get option text from options array
        const userOptCode = userAnswerIndex !== undefined ? q.options[userAnswerIndex].code : 'Skipped / Disqualified';
        const correctOptCode = q.options[q.correctAnswer].code;

        // Safe HTML
        const safeUserOpt = userOptCode.replace(/</g, "&lt;").replace(/>/g, "&gt;");
        const safeCorrectOpt = correctOptCode.replace(/</g, "&lt;").replace(/>/g, "&gt;");

        card.innerHTML = `
            <div class="flex justify-between items-center mb-6">
                <span class="text-xs font-black text-gray-300 dark:text-slate-700 uppercase tracking-widest">Question ${idx + 1}</span>
                <div class="flex items-center gap-2 px-5 py-2 rounded-full text-xs font-black uppercase ${isCorrect ? 'bg-green-50 dark:bg-green-900/20 text-green-600' : 'bg-red-50 dark:bg-red-900/20 text-red-600'}">
                    ${isCorrect ? t.correct : t.incorrect}
                </div>
            </div>
            <h4 class="text-xl font-black text-gray-800 dark:text-slate-100 mb-2 leading-relaxed text-start">${q.text}</h4>
            <div class="mb-6 relative z-10 w-full text-start text-xs font-bold text-gray-500">
                Target: <span class="code-font text-royal bg-royal/10 px-2 py-1 rounded mx-1" dir="ltr">${q.targetOutput}</span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="p-5 rounded-15px border-2 ${isCorrect ? 'bg-green-50/50 border-green-100' : 'bg-red-50/50 border-red-100'}">
                    <span class="text-[10px] text-gray-400 font-black mb-2 block uppercase text-start">${t.yourAnswer}</span>
                    <span class="text-lg font-bold code-font whitespace-pre-wrap text-left block ${isCorrect ? 'text-green-700' : 'text-red-700'}" dir="ltr">
                        ${safeUserOpt}
                    </span>
                </div>
                <div class="p-5 bg-green-50 dark:bg-green-900/20 rounded-15px border-2 border-green-100">
                    <span class="text-[10px] text-green-400 font-black mb-2 block uppercase text-start">${t.correctAnswer}</span>
                    <span class="text-lg font-bold text-green-700 code-font whitespace-pre-wrap text-left block" dir="ltr">${safeCorrectOpt}</span>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function renderCertificate(score) {
    const today = new Date().toLocaleDateString(state.language === 'ar' ? 'ar-EG' : 'en-US', {
        day: 'numeric', month: 'long', year: 'numeric'
    });

    document.getElementById('cert-student-name').textContent = state.studentName;
    document.getElementById('cert-score').textContent = Math.round(score);
    document.getElementById('cert-date').textContent = today;

    const wrapper = document.getElementById('certificate-inner');
    wrapper.style.direction = state.language === 'ar' ? 'rtl' : 'ltr';

    // Text changes
    document.getElementById('cert-title').textContent = state.language === 'ar' ? 'شهادة إنجاز' : 'Certificate of Achievement';
    document.getElementById('cert-body-1').textContent = state.language === 'ar' ? 'هذه الشهادة تشهد بأن الطالب' : 'This is to certify that';
    document.getElementById('cert-body-2').textContent = state.language === 'ar'
        ? `قد اجتاز بنجاح الدورة المتقدمة في أساسيات البرمجة (TOFAS) وحقق درجة متميزة تعكس قدراته التحليلية والبرمجية بنسبة:`
        : `has successfully completed the Professional Programming Basics track (TOFAS), demonstrating exceptional logical reasoning and coding skills with a score of:`;

    document.getElementById('cert-download-text').textContent = state.language === 'ar' ? 'تحميل شهادة التميز' : 'Download Certificate';
}

async function downloadCertificate() {
    const certRef = document.getElementById('certificate-inner');
    const btn = document.getElementById('download-cert-btn');
    const originalContent = btn.innerHTML;

    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    btn.disabled = true;

    try {
        const canvas = await html2canvas(certRef, {
            scale: 2,
            useCORS: true,
            backgroundColor: '#ffffff'
        });
        const image = canvas.toDataURL('image/png', 1.0);
        const link = document.createElement('a');
        link.download = `TOFAS_Certificate_${state.studentName.replace(/\s+/g, '_')}.png`;
        link.href = image;
        link.click();
    } catch (err) {
        console.error("Failed", err);
        window.print();
    } finally {
        btn.innerHTML = originalContent;
        btn.disabled = false;
    }
}

function restart() {
    state.currentStep = 'login'; // Go back to login or language? React app went to language or login?
    // App.tsx: onRestart sets step to LANGUAGE_SELECTION
    state.currentStep = 'language';
    showView('language');
}

// Initial Call
init();

// Expose functions to global scope for onclick handlers
window.selectLanguage = selectLanguage;
window.handleLogin = handleLogin;
window.handleOptionSelect = handleOptionSelect;
window.changeQuestion = changeQuestion;
window.finishQuiz = finishQuiz;
window.restart = restart;
window.downloadCertificate = downloadCertificate;
