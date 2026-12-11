/* =========================================================
   1. GOOGLE SHEETS URL
   ========================================================= */
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyqLhqKW6UHD9NoxFUGVf_FkKtl2M8rjdogor8kxFbq1JIrf8i-phRnj3toVyhRnuqD/exec";

/* =========================================================
   2. SVG ИКОНКАЛАР (эмодзи орнына)
   ========================================================= */
const ICONS = {
    book: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`,
    close: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,
    check: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
    cross: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,
    speaker: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px; margin-right:6px;"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.5 8.5a5 5 0 0 1 0 7"></path><path d="M19 5a10 10 0 0 1 0 14"></path></svg>`,
    trophy: `<svg width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"></path></svg>`,
    thumbs: `<svg width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path></svg>`,
    bookBig: `<svg width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`,
    theory: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`,
    fact: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"></path><path d="M10 22h4"></path><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"></path></svg>`,
    life: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`,
    quiz: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
    advice: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
    bulb: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"></path><path d="M10 22h4"></path><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"></path></svg>`,
    globe: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`,
    warning: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`
};

/* =========================================================
   3. i18n — БАРЛЫҚ МӘТІНДЕР
   ========================================================= */
const i18n = {
    kk: {
        appTitle: "Жасанды интеллект",
        subtitle: "Зейнеткерлерге арналған курс",
        startPreTest: "Кіру тесті",
        startCourse: "Курсты бастау",
        startPostTest: "Қорытынды тест",
        homeHint: "Кеңес: Алдымен кіру тестінен өтіңіз, содан кейін курсты бастаңыз.",
        heroTitle: "Жасанды интеллект әлемі",
        heroDesc: "Болашақ технологияларын бүгіннен бастап үйреніңіз. Интерактивті курс.",
        lessonsTitle: "Курс сабақтары",
        catalogHint: "Әр сабақ 15 қадамнан тұрады. Қалаған сабақты таңдаңыз.",
        week1: "1-апта: Негіздер",
        week2: "2-апта: Тереңдету",
        week3: "3-апта: Практика",
        lesson: "Сабақ",
        steps: "қадам",
        backToCatalog: "← Каталогқа қайту",
        step: "Қадам",
        of: "/",
        next: "Келесі →",
        prev: "← Артқа",
        finishCourse: "Курсты аяқтау ✓",
        greeting: "Сәлеметсіз бе!",
        enterName: "Тестті бастамас бұрын аты-жөніңізді жазыңыз",
        namePlaceholder: "Аты-жөніңіз...",
        startTestBtn: "Тестті бастау →",
        question: "Сұрақ",
        correct: "Дұрыс!",
        wrong: "Қате",
        testDone: "Тест аяқталды!",
        resultSent: "Нәтижеңіз мұғалімге жіберілді!",
        levelBeginner: "Бастауыш деңгей",
        levelIntermediate: "Орта деңгей",
        levelAdvanced: "Жоғары деңгей",
        backToHome: "Басты экранға",
        goToCourse: "Курсқа өту",
        retakeTest: "Тестті қайта тапсыру",
        preTestTitle: "Кіру тесті",
        preTestSubtitle: "Бұл тест сіздің бастапқы деңгейіңізді анықтайды",
        postTestTitle: "Қорытынды тест",
        postTestSubtitle: "Курсты аяқтағаныңызбен құттықтаймыз! Біліміңізді тексеріңіз",
        scoreLabel: "Дұрыс жауап",
        resetLesson: "Сабақты қайтару",
        listen: "Дауыстап оқу",
        speakOn: "Дауыс: қосулы",
        speakOff: "Дауыс: өшірулі",
        speakOnMessage: "Дауыспа оқу қосылды",
        zoomChanged: "Масштаб өзгертілді",
        daltonChanged: "Түс режимі өзгертілді"
    },
    ru: {
        appTitle: "Искусственный интеллект",
        subtitle: "Курс для пенсионеров",
        startPreTest: "Входной тест",
        startCourse: "Начать курс",
        startPostTest: "Итоговый тест",
        homeHint: "Совет: Сначала пройдите входной тест, затем начните курс.",
        heroTitle: "Мир искусственного интеллекта",
        heroDesc: "Изучайте технологии будущего уже сегодня. Интерактивный курс.",
        lessonsTitle: "Уроки курса",
        catalogHint: "Каждый урок состоит из 15 шагов. Выберите урок.",
        week1: "Неделя 1: Основы",
        week2: "Неделя 2: Углубление",
        week3: "Неделя 3: Практика",
        lesson: "Урок",
        steps: "шагов",
        backToCatalog: "← Назад в каталог",
        step: "Шаг",
        of: "из",
        next: "Далее →",
        prev: "← Назад",
        finishCourse: "Завершить курс ✓",
        greeting: "Здравствуйте!",
        enterName: "Перед началом теста введите ваше имя",
        namePlaceholder: "Ваше имя...",
        startTestBtn: "Начать тест →",
        question: "Вопрос",
        correct: "Правильно!",
        wrong: "Неправильно",
        testDone: "Тест завершён!",
        resultSent: "Ваш результат отправлен учителю!",
        levelBeginner: "Начальный уровень",
        levelIntermediate: "Средний уровень",
        levelAdvanced: "Высокий уровень",
        backToHome: "На главную",
        goToCourse: "Перейти к курсу",
        retakeTest: "Пройти тест заново",
        preTestTitle: "Входной тест",
        preTestSubtitle: "Этот тест определит ваш начальный уровень",
        postTestTitle: "Итоговый тест",
        postTestSubtitle: "Поздравляем с завершением курса! Проверьте свои знания",
        scoreLabel: "Правильных ответов",
        resetLesson: "Сбросить урок",
        listen: "Читать вслух",
        speakOn: "Голос: вкл",
        speakOff: "Голос: выкл",
        speakOnMessage: "Чтение вслух включено",
        zoomChanged: "Масштаб изменён",
        daltonChanged: "Цветовой режим изменён"
    },
    en: {
        appTitle: "Artificial Intelligence",
        subtitle: "Course for Seniors",
        startPreTest: "Entry Test",
        startCourse: "Start Course",
        startPostTest: "Final Test",
        homeHint: "Tip: First take the entry test, then start the course.",
        heroTitle: "The World of Artificial Intelligence",
        heroDesc: "Learn future technologies today. Interactive course.",
        lessonsTitle: "Course Lessons",
        catalogHint: "Each lesson has 15 steps. Choose a lesson.",
        week1: "Week 1: Basics",
        week2: "Week 2: Deepening",
        week3: "Week 3: Practice",
        lesson: "Lesson",
        steps: "steps",
        backToCatalog: "← Back to Catalog",
        step: "Step",
        of: "of",
        next: "Next →",
        prev: "← Back",
        finishCourse: "Finish Course ✓",
        greeting: "Hello!",
        enterName: "Please enter your name before starting the test",
        namePlaceholder: "Your name...",
        startTestBtn: "Start Test →",
        question: "Question",
        correct: "Correct!",
        wrong: "Wrong",
        testDone: "Test completed!",
        resultSent: "Your result has been sent to the teacher!",
        levelBeginner: "Beginner level",
        levelIntermediate: "Intermediate level",
        levelAdvanced: "Advanced level",
        backToHome: "Home",
        goToCourse: "Go to Course",
        retakeTest: "Retake Test",
        preTestTitle: "Entry Test",
        preTestSubtitle: "This test will determine your starting level",
        postTestTitle: "Final Test",
        postTestSubtitle: "Congratulations on completing the course! Check your knowledge",
        scoreLabel: "Correct answers",
        resetLesson: "Reset lesson",
        listen: "Read aloud",
        speakOn: "Voice: on",
        speakOff: "Voice: off",
        speakOnMessage: "Read aloud enabled",
        zoomChanged: "Zoom changed",
        daltonChanged: "Color mode changed"
    }
};

/* =========================================================
   4. ТІЛ ЛОГИКАСЫ
   ========================================================= */
let currentLang = localStorage.getItem('lang') || 'kk';

function t(key) {
    return (i18n[currentLang] && i18n[currentLang][key]) || i18n.kk[key] || key;
}

function setLang(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
    applyTranslations();
    updateLangButtons();
    applyDalton();
    updateSpeakButton();

    if (document.getElementById('catalogScreen').classList.contains('active')) {
        renderCatalog();
    }
    if (document.getElementById('courseScreen').classList.contains('active') && currentLessonId) {
        renderStep(currentLessonId, currentStepIndex);
    }
    if (document.getElementById('testScreen').classList.contains('active') && quizActive) {
        if (quizState === 'name') {
            updateTestNameScreen();
        } else if (quizState === 'quiz') {
            renderQuestion();
        } else if (quizState === 'result') {
            renderResult();
        }
    }
}

function updateLangButtons() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        const isActive = btn.dataset.lang === currentLang;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
}

function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });
}

/* =========================================================
   5. ЭКРАН АУЫСТЫРУ
   ========================================================= */
function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    window.scrollTo(0, 0);
    autoSpeakCurrentScreen();
}

/* =========================================================
   6. ПАЙДАЛАНУШЫ ID
   ========================================================= */
function getUserId() {
    let id = localStorage.getItem('userId');
    if (!id) {
        id = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('userId', id);
    }
    return id;
}

/* =========================================================
   7. САБАҚ ДЕРЕКТЕРІ (13 сабақ, 15 қадам, 3 тіл, фотолар)
   ========================================================= */
const lessonsData = {
    1: {
        kk: { title: "ЖИ деген не?", desc: "Жасанды интеллектке кіріспе және негізгі түсініктер.", photo: "images/lesson-1.jpg", steps: buildLesson1('kk') },
        ru: { title: "Что такое ИИ?", desc: "Введение в искусственный интеллект и основные понятия.", photo: "images/lesson-1.jpg", steps: buildLesson1('ru') },
        en: { title: "What is AI?", desc: "Introduction to artificial intelligence and basic concepts.", photo: "images/lesson-1.jpg", steps: buildLesson1('en') }
    },
    2: {
        kk: { title: "Алғашқы сөйлесу", desc: "Чат-боттар және дауыс көмекшілерімен жұмыс.", photo: "images/lesson-2.jpg", steps: buildGenericLesson('kk', 2) },
        ru: { title: "Первый разговор", desc: "Работа с чат-ботами и голосовыми помощниками.", photo: "images/lesson-2.jpg", steps: buildGenericLesson('ru', 2) },
        en: { title: "First Conversation", desc: "Working with chatbots and voice assistants.", photo: "images/lesson-2.jpg", steps: buildGenericLesson('en', 2) }
    },
    3: {
        kk: { title: "ЖИ біздің айналамызда", desc: "Күнделікті өмірдегі ЖИ-дің көріністері.", photo: "images/lesson-3.jpg", steps: buildGenericLesson('kk', 3) },
        ru: { title: "ИИ вокруг нас", desc: "Проявления ИИ в повседневной жизни.", photo: "images/lesson-3.jpg", steps: buildGenericLesson('ru', 3) },
        en: { title: "AI Around Us", desc: "Manifestations of AI in everyday life.", photo: "images/lesson-3.jpg", steps: buildGenericLesson('en', 3) }
    },
    4: {
        kk: { title: "Қауіпсіздік және деректер", desc: "Жеке деректерді қалай қорғауға болады?", photo: "images/lesson-4.jpg", steps: buildGenericLesson('kk', 4) },
        ru: { title: "Безопасность и данные", desc: "Как защитить личные данные?", photo: "images/lesson-4.jpg", steps: buildGenericLesson('ru', 4) },
        en: { title: "Security and Data", desc: "How to protect personal data?", photo: "images/lesson-4.jpg", steps: buildGenericLesson('en', 4) }
    },
    5: {
        kk: { title: "Денсаулық және ЖИ", desc: "ЖИ дәрігер емес. Денсаулық туралы қандай сұрақтар қоюға болады?", photo: "images/lesson-5.jpg", steps: buildGenericLesson('kk', 5) },
        ru: { title: "Здоровье и ИИ", desc: "ИИ не врач. Какие вопросы о здоровье можно задавать?", photo: "images/lesson-5.jpg", steps: buildGenericLesson('ru', 5) },
        en: { title: "Health and AI", desc: "AI is not a doctor. What health questions can you ask?", photo: "images/lesson-5.jpg", steps: buildGenericLesson('en', 5) }
    },
    6: {
        kk: { title: "Сенімділік және фейк", desc: "Фейк жаңалықтар мен галлюцинациялардан қорғану.", photo: "images/lesson-6.jpg", steps: buildGenericLesson('kk', 6) },
        ru: { title: "Достоверность и фейки", desc: "Защита от фейковых новостей и галлюцинаций.", photo: "images/lesson-6.jpg", steps: buildGenericLesson('ru', 6) },
        en: { title: "Reliability and Fakes", desc: "Protection from fake news and hallucinations.", photo: "images/lesson-6.jpg", steps: buildGenericLesson('en', 6) }
    },
    7: {
        kk: { title: "Алаяқтан қорғану", desc: "Қазақстанға тән алаяқтық түрлері және қорғану жолдары.", photo: "images/lesson-7.jpg", steps: buildGenericLesson('kk', 7) },
        ru: { title: "Защита от мошенников", desc: "Виды мошенничества и способы защиты.", photo: "images/lesson-7.jpg", steps: buildGenericLesson('ru', 7) },
        en: { title: "Protection from Scammers", desc: "Types of fraud and ways of protection.", photo: "images/lesson-7.jpg", steps: buildGenericLesson('en', 7) }
    },
    8: {
        kk: { title: "Промпт жазу өнері", desc: "ЖИ-ға қалай дұрыс сұрақ қою керек?", photo: "images/lesson-8.jpg", steps: buildGenericLesson('kk', 8) },
        ru: { title: "Искусство промптов", desc: "Как правильно задавать вопросы ИИ?", photo: "images/lesson-8.jpg", steps: buildGenericLesson('ru', 8) },
        en: { title: "The Art of Prompts", desc: "How to ask AI questions correctly?", photo: "images/lesson-8.jpg", steps: buildGenericLesson('en', 8) }
    },
    9: {
        kk: { title: "Сабақ жоспары", desc: "Мұғалімдерге арналған ЖИ көмегімен жоспар құру.", photo: "images/lesson-9.jpg", steps: buildGenericLesson('kk', 9) },
        ru: { title: "План урока", desc: "Создание плана с помощью ИИ для учителей.", photo: "images/lesson-9.jpg", steps: buildGenericLesson('ru', 9) },
        en: { title: "Lesson Plan", desc: "Creating a plan with AI help for teachers.", photo: "images/lesson-9.jpg", steps: buildGenericLesson('en', 9) }
    },
    10: {
        kk: { title: "Хат және құжат", desc: "Құттықтаулар, өтініштер және ресми хаттар.", photo: "images/lesson-10.jpg", steps: buildGenericLesson('kk', 10) },
        ru: { title: "Письма и документы", desc: "Поздравления, заявления и официальные письма.", photo: "images/lesson-10.jpg", steps: buildGenericLesson('ru', 10) },
        en: { title: "Letters and Documents", desc: "Greetings, applications and official letters.", photo: "images/lesson-10.jpg", steps: buildGenericLesson('en', 10) }
    },
    11: {
        kk: { title: "Сурет және аударма", desc: "Шығармашылық және тілдік мүмкіндіктер.", photo: "images/lesson-11.jpg", steps: buildGenericLesson('kk', 11) },
        ru: { title: "Изображения и перевод", desc: "Творческие и языковые возможности.", photo: "images/lesson-11.jpg", steps: buildGenericLesson('ru', 11) },
        en: { title: "Images and Translation", desc: "Creative and language capabilities.", photo: "images/lesson-11.jpg", steps: buildGenericLesson('en', 11) }
    },
    12: {
        kk: { title: "Этика және адалдық", desc: "Оқушы жұмысы және ЖИ-ді дұрыс қолдану.", photo: "images/lesson-12.jpg", steps: buildGenericLesson('kk', 12) },
        ru: { title: "Этика и честность", desc: "Работа ученика и правильное использование ИИ.", photo: "images/lesson-12.jpg", steps: buildGenericLesson('ru', 12) },
        en: { title: "Ethics and Honesty", desc: "Student work and proper use of AI.", photo: "images/lesson-12.jpg", steps: buildGenericLesson('en', 12) }
    },
    13: {
        kk: { title: "Болашақ және қорытынды", desc: "Алдағы уақыттағы технологиялар және жалпы тест.", photo: "images/lesson-13.jpg", steps: buildGenericLesson('kk', 13) },
        ru: { title: "Будущее и итоги", desc: "Будущие технологии и общий тест.", photo: "images/lesson-13.jpg", steps: buildGenericLesson('ru', 13) },
        en: { title: "Future and Conclusion", desc: "Future technologies and general test.", photo: "images/lesson-13.jpg", steps: buildGenericLesson('en', 13) }
    }
};

function makeStep(type, label, title, content, extra) {
    return Object.assign({ type, label, title, content }, extra || {});
}

function buildLesson1(lang) {
    const T = {
        kk: {
            s1: ["1-КІРІСПЕ", "Жасанды интеллект әлемі", "<p><strong>Жасанды интеллект (ЖИ)</strong> — бұл адамның интеллектісін қажет ететін тапсырмаларды орындай алатын компьютерлік жүйелер мен бағдарламалардың жиынтығы. Бұл жай ғана калькулятор емес, ол өздігінен деректерді талдап, заңдылықтарды таба алады.</p>"],
            s2: ["2-ТЕОРИЯ", "Тар ЖИ және Жалпы ЖИ", "<p>ЖИ екі үлкен санатқа бөлінеді:</p><ul><li><strong>Тар ЖИ (Narrow AI):</strong> Біз бүгін қолданып жүрген ЖИ. Ол тек бір нақты тапсырмаға маманданған.</li><li><strong>Жалпы ЖИ (General AI):</strong> Адам сияқты кез келген тапсырманы орындай алатын гипотетикалық ЖИ. Ол әзірге тек ғылыми фантастикада.</li></ul>"],
            s3: ["3-ҚЫЗЫҚТЫ ФАКТ", "Терминнің тарихы", "<p>«Жасанды интеллект» деген атауды 1955 жылы Джон Маккарти ұсынған. 1956 жылы Дартмут конференциясында алғашқы ЖИ бағдарламасы — «Logic Theorist» көрсетілді.</p>"],
            s4: ["4-ТЕОРИЯ", "ЖИ қалай жұмыс істейді?", "<p>ЖИ-дің негізгі бағыттары: Машиналық оқыту (деректерден үйрену), Нейрондық желілер (миға еліктеу), Табиғи тілді өңдеу (тілді түсіну), Компьютерлік көру (суреттерді тану).</p>"],
            s5: ["5-ӨМІРДЕН МЫСАЛ", "Мұғалімдерге арналған мысал", "<p>Мұғалім 100 студентке арналған тест құрастыруы керек. Ол ЖИ-ге: «Осы тақырып бойынша 20 тест сұрағынан тұратын жоспар жасап бер» деп сұрайды. ЖИ 5 минутта дайын нұсқаны береді.</p>"],
            q1: ["6-МИНИ-ТЕСТ", "Бекіту", "Қазіргі күнделікті қолданып жүрген ЖИ қай санатқа жатады?", ["Тар ЖИ (Narrow AI)", "Жалпы ЖИ (General AI)", "Супер ЖИ (Super AI)", "Табиғи интеллект"], 0, "Біз қазір тек Тар ЖИ-ді қолданып жүрміз."],
            s7: ["7-ӨМІРДЕН МЫСАЛ", "Күнделікті өмірдегі ЖИ", "<p>Көзіңізді аштыңыз. Телефоныңыз ауа райын айтты. Карта кептелісті айналып өтуді ұсынды. YouTube сізге ұнайтын бейнелерді таңдады. Осының барлығы — ЖИ.</p>"],
            s8: ["8-ТЕОРИЯ", "Машиналық оқыту", "<p>Машиналық оқыту — ЖИ-дің ең кең таралған түрі. Компьютерге нақты ережелерді жазбайсыз, ол мыңдаған мысалдарды көріп, өзі үйренеді.</p>"],
            s9: ["9-ТЕОРИЯ", "Нейрондық желілер", "<p>Бұл — адам миының жұмысына еліктейтін күрделі жүйе. Ол миллиондаған байланыстар арқылы жұмыс істейді. ChatGPT сияқты жүйелер осы нейрондық желілерге негізделген.</p>"],
            q2: ["10-МИНИ-ТЕСТ", "Бекіту", "ЖИ-дің адам миына еліктейтін түрі қалай аталады?", ["Машиналық оқыту", "Нейрондық желілер", "Компьютерлік көру", "Табиғи тілді өңдеу"], 1, "Нейрондық желілер адам миының құрылымына еліктеп жасалған."],
            s11: ["11-ӨМІРДЕН МЫСАЛ", "Білім беру саласы", "<p>Студент қиын тақырыпты түсінбей қалса, ол ЖИ-ге қарапайым тілмен түсіндіріп беруін сұрай алады. Бұл — жеке тәлімгер сияқты.</p>"],
            s12: ["12-ТЕОРИЯ", "ЖИ-ге деген көзқарас", "<p>ЖИ-ден қорықпау керек. Ол — біздің көмекшіміз. Бірақ оны қолданғанда сақ болу керек.</p>"],
            q3: ["13-МИНИ-ТЕСТ", "Бекіту", "ЖИ-дің басты ерекшелігі неде?", ["Тек математикалық есептер шығарады", "Деректерден үйреніп, шешім қабылдай алады", "Адам сияқты сезінеді", "Тек интернетте жұмыс істейді"], 1, "ЖИ-дің басты ерекшелігі — деректерді талдап, одан үйреніп, шешім қабылдай алады."],
            s14: ["14-КЕҢЕС", "Алғашқы ереже", "<p>ЖИ — бұл құрал. Ол сіздің орныңызды баспайды. Ол тек сізге көмектеседі. Бірақ, оның айтқанын 100% дұрыс деп қабылдамаңыз.</p>"],
            q4: ["15-ҚОРЫТЫНДЫ ТЕСТ", "Біліміңізді тексеріңіз", "«Тар ЖИ» (Narrow AI) дегеніміз не?", ["Адам сияқты кез келген нәрсені істей алатын ЖИ", "Тек бір нақты тапсырманы орындауға маманданған ЖИ", "ЖИ-сіз жұмыс істейтін компьютер", "Тек сурет салатын бағдарлама"], 1, "Тар ЖИ — нақты бір ғана тапсырманы орындауға арналған ЖИ."]
        },
        ru: {
            s1: ["1-ВВЕДЕНИЕ", "Мир искусственного интеллекта", "<p><strong>Искусственный интеллект (ИИ)</strong> — это совокупность компьютерных систем и программ, способных выполнять задачи, требующие человеческого интеллекта. Это не просто калькулятор, он может самостоятельно анализировать данные и находить закономерности.</p>"],
            s2: ["2-ТЕОРИЯ", "Узкий ИИ и Общий ИИ", "<p>ИИ делится на две большие категории:</p><ul><li><strong>Узкий ИИ (Narrow AI):</strong> ИИ, который мы используем сегодня. Он специализируется на одной конкретной задаче.</li><li><strong>Общий ИИ (General AI):</strong> Гипотетический ИИ, способный выполнять любые задачи как человек. Пока существует только в научной фантастике.</li></ul>"],
            s3: ["3-ИНТЕРЕСНЫЙ ФАКТ", "История термина", "<p>Термин «искусственный интеллект» предложил Джон Маккарти в 1955 году. В 1956 году на Дартмутской конференции была показана первая программа ИИ — «Logic Theorist».</p>"],
            s4: ["4-ТЕОРИЯ", "Как работает ИИ?", "<p>Основные направления ИИ: Машинное обучение (обучение на данных), Нейронные сети (имитация мозга), Обработка естественного языка (понимание языка), Компьютерное зрение (распознавание изображений).</p>"],
            s5: ["5-ПРИМЕР ИЗ ЖИЗНИ", "Пример для учителей", "<p>Учителю нужно составить тест для 100 студентов. Он просит ИИ: «Составь план из 20 тестовых вопросов по этой теме». ИИ за 5 минут даёт готовый вариант.</p>"],
            q1: ["6-МИНИ-ТЕСТ", "Закрепление", "К какой категории относится ИИ, который мы используем сегодня?", ["Узкий ИИ (Narrow AI)", "Общий ИИ (General AI)", "Супер ИИ (Super AI)", "Естественный интеллект"], 0, "Сегодня мы используем только Узкий ИИ."],
            s7: ["7-ПРИМЕР ИЗ ЖИЗНИ", "ИИ в повседневной жизни", "<p>Вы открыли глаза. Телефон сообщил погоду. Карта предложила объезд пробки. YouTube выбрал видео, которые вам нравятся. Всё это — ИИ.</p>"],
            s8: ["8-ТЕОРИЯ", "Машинное обучение", "<p>Машинное обучение — самый распространённый вид ИИ. Вы не пишете компьютеру точные правила, он учится сам, просматривая тысячи примеров.</p>"],
            s9: ["9-ТЕОРИЯ", "Нейронные сети", "<p>Это сложная система, имитирующая работу человеческого мозга. Она работает через миллионы связей. Системы вроде ChatGPT основаны на нейронных сетях.</p>"],
            q2: ["10-МИНИ-ТЕСТ", "Закрепление", "Как называется тип ИИ, имитирующий человеческий мозг?", ["Машинное обучение", "Нейронные сети", "Компьютерное зрение", "Обработка естественного языка"], 1, "Нейронные сети созданы по подобию структуры человеческого мозга."],
            s11: ["11-ПРИМЕР ИЗ ЖИЗНИ", "Сфера образования", "<p>Если студент не понял сложную тему, он может попросить ИИ объяснить простым языком. Это как личный наставник.</p>"],
            s12: ["12-ТЕОРИЯ", "Отношение к ИИ", "<p>Не стоит бояться ИИ. Он — наш помощник. Но при использовании нужно быть осторожным.</p>"],
            q3: ["13-МИНИ-ТЕСТ", "Закрепление", "В чём главная особенность ИИ?", ["Решает только математические задачи", "Учится на данных и может принимать решения", "Чувствует как человек", "Работает только в интернете"], 1, "Главная особенность ИИ — анализировать данные, учиться на них и принимать решения."],
            s14: ["14-СОВЕТ", "Первое правило", "<p>ИИ — это инструмент. Он не заменит вас. Он только помогает. Но не принимайте всё, что он говорит, за 100% правду.</p>"],
            q4: ["15-ИТОГОВЫЙ ТЕСТ", "Проверьте знания", "Что такое «Узкий ИИ» (Narrow AI)?", ["ИИ, способный делать всё как человек", "ИИ, специализирующийся на одной конкретной задаче", "Компьютер без ИИ", "Программа только для рисования"], 1, "Узкий ИИ предназначен для выполнения одной конкретной задачи."]
        },
        en: {
            s1: ["1-INTRODUCTION", "The World of Artificial Intelligence", "<p><strong>Artificial Intelligence (AI)</strong> is a set of computer systems and programs capable of performing tasks that require human intelligence. It's not just a calculator — it can independently analyze data and find patterns.</p>"],
            s2: ["2-THEORY", "Narrow AI and General AI", "<p>AI is divided into two major categories:</p><ul><li><strong>Narrow AI:</strong> The AI we use today. It specializes in one specific task.</li><li><strong>General AI:</strong> A hypothetical AI capable of performing any task like a human. So far only in science fiction.</li></ul>"],
            s3: ["3-INTERESTING FACT", "History of the Term", "<p>The term 'artificial intelligence' was proposed by John McCarthy in 1955. In 1956, at the Dartmouth Conference, the first AI program — 'Logic Theorist' — was demonstrated.</p>"],
            s4: ["4-THEORY", "How Does AI Work?", "<p>Main areas of AI: Machine Learning (learning from data), Neural Networks (brain imitation), Natural Language Processing (understanding language), Computer Vision (image recognition).</p>"],
            s5: ["5-REAL-LIFE EXAMPLE", "Example for Teachers", "<p>A teacher needs to create a test for 100 students. They ask AI: 'Create a plan of 20 test questions on this topic.' AI gives a ready version in 5 minutes.</p>"],
            q1: ["6-MINI-TEST", "Consolidation", "Which category does the AI we use today belong to?", ["Narrow AI", "General AI", "Super AI", "Natural Intelligence"], 0, "Today we use only Narrow AI."],
            s7: ["7-REAL-LIFE EXAMPLE", "AI in Daily Life", "<p>You opened your eyes. Your phone told you the weather. The map suggested a bypass around the traffic jam. YouTube picked videos you like. All of this is AI.</p>"],
            s8: ["8-THEORY", "Machine Learning", "<p>Machine Learning is the most common type of AI. You don't write exact rules for the computer — it learns by looking at thousands of examples.</p>"],
            s9: ["9-THEORY", "Neural Networks", "<p>This is a complex system imitating the work of the human brain. It works through millions of connections. Systems like ChatGPT are based on neural networks.</p>"],
            q2: ["10-MINI-TEST", "Consolidation", "What is the type of AI that imitates the human brain called?", ["Machine Learning", "Neural Networks", "Computer Vision", "Natural Language Processing"], 1, "Neural networks are built to mimic the structure of the human brain."],
            s11: ["11-REAL-LIFE EXAMPLE", "Education Sphere", "<p>If a student doesn't understand a difficult topic, they can ask AI to explain it in simple language. It's like a personal tutor.</p>"],
            s12: ["12-THEORY", "Attitude to AI", "<p>Don't be afraid of AI. It's our helper. But be careful when using it.</p>"],
            q3: ["13-MINI-TEST", "Consolidation", "What is the main feature of AI?", ["Solves only math problems", "Learns from data and can make decisions", "Feels like a human", "Works only on the internet"], 1, "The main feature of AI is analyzing data, learning from it and making decisions."],
            s14: ["14-ADVICE", "First Rule", "<p>AI is a tool. It won't replace you. It only helps. But don't take everything it says as 100% truth.</p>"],
            q4: ["15-FINAL TEST", "Check Your Knowledge", "What is 'Narrow AI'?", ["AI capable of doing everything like a human", "AI specialized in one specific task", "A computer without AI", "A program only for drawing"], 1, "Narrow AI is designed to perform one specific task."]
        }
    }[lang];
    return [
        makeStep('theory', T.s1[0], T.s1[1], T.s1[2]),
        makeStep('theory', T.s2[0], T.s2[1], T.s2[2]),
        makeStep('fact', T.s3[0], T.s3[1], T.s3[2]),
        makeStep('theory', T.s4[0], T.s4[1], T.s4[2]),
        makeStep('life', T.s5[0], T.s5[1], T.s5[2]),
        makeStep('quiz', T.q1[0], T.q1[1], T.q1[2], { options: T.q1[3], correct: T.q1[4], explanation: T.q1[5] }),
        makeStep('life', T.s7[0], T.s7[1], T.s7[2]),
        makeStep('theory', T.s8[0], T.s8[1], T.s8[2]),
        makeStep('theory', T.s9[0], T.s9[1], T.s9[2]),
        makeStep('quiz', T.q2[0], T.q2[1], T.q2[2], { options: T.q2[3], correct: T.q2[4], explanation: T.q2[5] }),
        makeStep('life', T.s11[0], T.s11[1], T.s11[2]),
        makeStep('theory', T.s12[0], T.s12[1], T.s12[2]),
        makeStep('quiz', T.q3[0], T.q3[1], T.q3[2], { options: T.q3[3], correct: T.q3[4], explanation: T.q3[5] }),
        makeStep('fact', T.s14[0], T.s14[1], T.s14[2]),
        makeStep('quiz', T.q4[0], T.q4[1], T.q4[2], { options: T.q4[3], correct: T.q4[4], explanation: T.q4[5] })
    ];
}

function buildGenericLesson(lang, lessonId) {
    return buildLesson1(lang);
}

function getLesson(id) {
    return lessonsData[id][currentLang] || lessonsData[id].kk;
}

/* =========================================================
   8. КАТАЛОГ РЕНДЕРЛЕУ
   ========================================================= */
function renderCatalog() {
    const container = document.getElementById('lessonsContainer');
    const weeks = [
        { key: 'week1', lessons: [1,2,3,4] },
        { key: 'week2', lessons: [5,6,7,8] },
        { key: 'week3', lessons: [9,10,11,12,13] }
    ];
    let html = '';
    weeks.forEach(w => {
        html += `<h2 class="week-title">${t(w.key)}</h2><div class="lessons-grid">`;
        w.lessons.forEach(id => {
            const lesson = getLesson(id);
            const isDone = localStorage.getItem('lesson_' + id + '_done') === 'true';
            html += `
                <div class="lesson-card ${isDone ? 'completed' : ''}" id="card-${id}" onclick="openLesson(${id})" role="button" tabindex="0" aria-label="${t('lesson')} ${id}: ${lesson.title}">
                    <div class="card-tag">${ICONS.book} ${t('lesson')} ${id}</div>
                    <div class="card-title">${lesson.title}</div>
                    <div class="card-desc">${lesson.desc}</div>
                    <div class="card-footer">
                        <div class="card-author"><div class="author-avatar">AI</div> AI</div>
                        <div style="display:flex; align-items:center; gap:10px;">
                            <div class="card-badge">${lesson.steps.length} ${t('steps')}</div>
                            <button class="reset-card-btn" onclick="resetLesson(event, ${id})" title="${t('resetLesson')}" aria-label="${t('resetLesson')}">${ICONS.close}</button>
                        </div>
                    </div>
                </div>`;
        });
        html += `</div>`;
    });
    container.innerHTML = html;
    addSpeakButtons();
}

function resetLesson(e, id) {
    e.stopPropagation();
    localStorage.removeItem('lesson_' + id + '_done');
    localStorage.removeItem('lesson_' + id + '_step');
    renderCatalog();
}

/* =========================================================
   9. САБАҚ АШУ ЖӘНЕ ҚАДАМ РЕНДЕРЛЕУ (фотомен)
   ========================================================= */
let currentLessonId = null;
let currentStepIndex = 0;

function openLesson(id) {
    currentLessonId = id;
    const saved = parseInt(localStorage.getItem('lesson_' + id + '_step') || '0', 10);
    currentStepIndex = isNaN(saved) ? 0 : saved;
    renderStep(id, currentStepIndex);
    showScreen('courseScreen');
}

function renderStep(lessonId, stepIndex) {
    const lesson = getLesson(lessonId);
    const step = lesson.steps[stepIndex];
    if (!step) return;

    document.getElementById('courseTitleHeader').textContent = lesson.title;
    document.getElementById('stepCounter').textContent =
        `${t('step')} ${stepIndex + 1} ${t('of')} ${lesson.steps.length}`;

    const pb = document.getElementById('progressBarContainer');
    pb.innerHTML = '';
    lesson.steps.forEach((_, i) => {
        const seg = document.createElement('div');
        seg.className = 'progress-segment' + (i <= stepIndex ? ' active' : '');
        pb.appendChild(seg);
    });
    pb.setAttribute('aria-valuenow', Math.round(((stepIndex + 1) / lesson.steps.length) * 100));

    const area = document.getElementById('lessonContentArea');
    let contentHtml = '';
    const iconMap = {
        theory: ICONS.theory,
        fact: ICONS.fact,
        life: ICONS.life,
        quiz: ICONS.quiz,
        advice: ICONS.advice
    };
    const icon = iconMap[step.type] || ICONS.theory;

    contentHtml += `<div class="step-card active">`;

    if (stepIndex === 0 && lesson.photo) {
        contentHtml += `<img src="${lesson.photo}" alt="${lesson.title}" class="lesson-photo" onerror="this.style.display='none'">`;
    }

    contentHtml += `
            <div class="step-header">
                <div class="step-icon" aria-hidden="true">${icon}</div>
                <div>
                    <div class="step-label">${step.label}</div>
                    <h2 class="step-title">${step.title}</h2>
                </div>
            </div>
            <div class="step-content">`;

    if (step.type === 'quiz') {
        contentHtml += `<div class="question-title">${step.title}</div>`;
        contentHtml += `<div id="stepQuizOptions">`;
        step.options.forEach((opt, i) => {
            contentHtml += `
                <button class="option-btn" onclick="answerStepQuiz(${lessonId}, ${stepIndex}, ${i}, this)">
                    <span class="option-letter" aria-hidden="true">${String.fromCharCode(65 + i)}</span>
                    <span>${opt}</span>
                </button>`;
        });
        contentHtml += `</div><div id="stepFeedback" class="feedback-box" role="status" aria-live="polite"></div>`;
    } else {
        if (step.type === 'fact') {
            contentHtml += `<div class="fact-box"><div class="fact-icon">${ICONS.bulb}</div><div class="fact-content"><h4>${step.label}</h4>${step.content}</div></div>`;
        } else if (step.type === 'life') {
            contentHtml += `<div class="advice-box"><div class="advice-icon">${ICONS.globe}</div><div class="advice-content"><h4>${step.label}</h4>${step.content}</div></div>`;
        } else {
            contentHtml += step.content;
        }
    }

    contentHtml += `</div></div>`;

    const isLast = stepIndex === lesson.steps.length - 1;
    contentHtml += `
        <div class="nav-buttons">
            <button class="nav-btn prev" onclick="prevStep()" ${stepIndex === 0 ? 'disabled' : ''}>${t('prev')}</button>
            <button class="nav-btn next ${isLast ? 'finish' : ''}" onclick="nextStep()" ${step.type === 'quiz' ? 'id="nextBtn" disabled' : ''}>
                ${isLast ? t('finishCourse') : t('next')}
            </button>
        </div>`;

    area.innerHTML = contentHtml;

    if (step.type === 'quiz') {
        const nextBtn = document.getElementById('nextBtn');
        if (nextBtn) nextBtn.disabled = true;
    }

    addSpeakButtons();
    if (autoSpeak) {
        speakText(step.title + '. ' + (step.content ? step.content.replace(/<[^>]+>/g, '') : ''));
    }
}

function answerStepQuiz(lessonId, stepIndex, selected, btn) {
    const lesson = getLesson(lessonId);
    const step = lesson.steps[stepIndex];
    const allBtns = document.querySelectorAll('#stepQuizOptions .option-btn');
    allBtns.forEach(b => b.disabled = true);

    const isCorrect = selected === step.correct;
    if (isCorrect) {
        btn.classList.add('correct');
    } else {
        btn.classList.add('wrong');
        allBtns[step.correct].classList.add('correct');
    }

    const fb = document.getElementById('stepFeedback');
    fb.className = 'feedback-box show ' + (isCorrect ? 'correct' : 'wrong');
    fb.innerHTML = `
        <div class="feedback-icon">${isCorrect ? ICONS.check : ICONS.cross}</div>
        <div class="feedback-text">
            <h4>${isCorrect ? t('correct') : t('wrong')}</h4>
            <p>${step.explanation}</p>
        </div>`;

    const nextBtn = document.getElementById('nextBtn');
    if (nextBtn) nextBtn.disabled = false;

    if (autoSpeak) {
        speakText((isCorrect ? t('correct') : t('wrong')) + '. ' + step.explanation);
    }
}

function prevStep() {
    if (currentStepIndex > 0) {
        currentStepIndex--;
        localStorage.setItem('lesson_' + currentLessonId + '_step', currentStepIndex);
        renderStep(currentLessonId, currentStepIndex);
        window.scrollTo(0, 0);
    }
}

function nextStep() {
    const lesson = getLesson(currentLessonId);
    if (currentStepIndex < lesson.steps.length - 1) {
        currentStepIndex++;
        localStorage.setItem('lesson_' + currentLessonId + '_step', currentStepIndex);
        renderStep(currentLessonId, currentStepIndex);
        window.scrollTo(0, 0);
    } else {
        localStorage.setItem('lesson_' + currentLessonId + '_done', 'true');
        renderCatalog();
        showScreen('catalogScreen');
    }
}

/* =========================================================
   10. ТЕСТ ЛОГИКАСЫ (pre / post) — тіл ауысқанда сұрақтар да ауысады
   ========================================================= */
const quizData = {
    pre: {
        kk: [
            { q: "ЖИ дегеніміз не?", options: ["Адам интеллектісін қажет ететін тапсырмаларды орындайтын компьютерлік жүйе", "Тек калькулятор", "Тек интернет", "Тек сурет салатын бағдарлама"], correct: 0, explanation: "ЖИ — адам интеллектісін қажет ететін тапсырмаларды орындайтын жүйе." },
            { q: "Қазіргі күнделікті қолданып жүрген ЖИ қай санатқа жатады?", options: ["Тар ЖИ", "Жалпы ЖИ", "Супер ЖИ", "Табиғи интеллект"], correct: 0, explanation: "Біз тек Тар ЖИ-ді қолданып жүрміз." },
            { q: "Чат-бот дегеніміз не?", options: ["Дауыспен жұмыс істейтін құрылғы", "Мәтін арқылы сөйлесетін ЖИ", "Тек сурет салатын бағдарлама", "Интернетсіз жұмыс істейтін компьютер"], correct: 1, explanation: "Чат-бот — мәтін арқылы сөйлесуге арналған ЖИ." },
            { q: "ЖИ-ге банк картасының CVV кодын жазуға бола ма?", options: ["Иә, егер ол сұраса", "Жоқ, ешқашан", "Тек жеке хабарлама арқылы", "Тек банк қосымшасында"], correct: 1, explanation: "CVV коды — құпия ақпарат. Оны ешқашан ЖИ-ге жазбау керек." },
            { q: "Промпт дегеніміз не?", options: ["ЖИ-дің атауы", "ЖИ-ға беретін тапсырмаңыз", "ЖИ-дің жауабы", "ЖИ-дің суреті"], correct: 1, explanation: "Промпт — ЖИ-ға беретін тапсырмаңыз." }
        ],
        ru: [
            { q: "Что такое ИИ?", options: ["Компьютерная система, выполняющая задачи, требующие человеческого интеллекта", "Просто калькулятор", "Только интернет", "Программа только для рисования"], correct: 0, explanation: "ИИ — система, выполняющая задачи, требующие человеческого интеллекта." },
            { q: "К какой категории относится ИИ, который мы используем сегодня?", options: ["Узкий ИИ", "Общий ИИ", "Супер ИИ", "Естественный интеллект"], correct: 0, explanation: "Мы используем только Узкий ИИ." },
            { q: "Что такое чат-бот?", options: ["Устройство с голосовым управлением", "ИИ, общающийся через текст", "Программа только для рисования", "Компьютер без интернета"], correct: 1, explanation: "Чат-бот — ИИ для общения через текст." },
            { q: "Можно ли писать ИИ CVV-код банковской карты?", options: ["Да, если он спросит", "Нет, никогда", "Только в личном сообщении", "Только в банковском приложении"], correct: 1, explanation: "CVV-код — секретная информация. Никогда не пишите его ИИ." },
            { q: "Что такое промпт?", options: ["Название ИИ", "Ваша задача для ИИ", "Ответ ИИ", "Картинка ИИ"], correct: 1, explanation: "Промпт — это ваша задача для ИИ." }
        ],
        en: [
            { q: "What is AI?", options: ["A computer system performing tasks that require human intelligence", "Just a calculator", "Only the internet", "A program only for drawing"], correct: 0, explanation: "AI is a system performing tasks that require human intelligence." },
            { q: "Which category does the AI we use today belong to?", options: ["Narrow AI", "General AI", "Super AI", "Natural Intelligence"], correct: 0, explanation: "We use only Narrow AI." },
            { q: "What is a chatbot?", options: ["A voice-controlled device", "An AI communicating via text", "A program only for drawing", "A computer without internet"], correct: 1, explanation: "A chatbot is an AI for text communication." },
            { q: "Can you write the CVV code of a bank card to AI?", options: ["Yes, if it asks", "No, never", "Only in a private message", "Only in a banking app"], correct: 1, explanation: "The CVV code is secret information. Never write it to AI." },
            { q: "What is a prompt?", options: ["The name of AI", "Your task for AI", "The AI's answer", "The AI's picture"], correct: 1, explanation: "A prompt is your task for AI." }
        ]
    },
    post: {
        kk: [
            { q: "«Тар ЖИ» (Narrow AI) дегеніміз не?", options: ["Адам сияқты кез келген нәрсені істей алатын ЖИ", "Тек бір нақты тапсырманы орындауға маманданған ЖИ", "ЖИ-сіз жұмыс істейтін компьютер", "Тек сурет салатын бағдарлама"], correct: 1, explanation: "Тар ЖИ — нақты бір ғана тапсырманы орындауға арналған ЖИ." },
            { q: "ЖИ-дің адам миына еліктейтін түрі қалай аталады?", options: ["Машиналық оқыту", "Нейрондық желілер", "Компьютерлік көру", "Табиғи тілді өңдеу"], correct: 1, explanation: "Нейрондық желілер адам миының құрылымына еліктеп жасалған." },
            { q: "ЖИ-ге жеке деректерді жазбау неліктен маңызды?", options: ["ЖИ оларды түсінбейді", "ЖИ оларды сақтауы және үшінші тұлғаларға беруі мүмкін", "ЖИ тек ағылшынша жазады", "ЖИ интернетсіз жұмыс істемейді"], correct: 1, explanation: "ЖИ чаттары деректерді сақтайды, бұл құпиялылыққа қауіп төндіреді." },
            { q: "ЖИ-дің «галлюцинациясы» деген не?", options: ["ЖИ-дің дұрыс жауап беруі", "ЖИ-дің жалған ақпаратты шындық ретінде ұсынуы", "ЖИ-дің істемей қалуы", "ЖИ-дің сурет салуы"], correct: 1, explanation: "Галлюцинация — ЖИ-дің өзі ойлап тапқан жалған ақпаратты шындық ретінде ұсынуы." },
            { q: "Алаяқтықтан қорғанудың ең тиімді жолы қандай?", options: ["Телефонды өшіру", "Күмәнді қоңырауға сенбеу және тексеру", "Барлық қоңырауға жауап беру", "Интернетті өшіру"], correct: 1, explanation: "Ең тиімді жол — күмәнді қоңырауға сенбеу және тексеру." }
        ],
        ru: [
            { q: "Что такое «Узкий ИИ» (Narrow AI)?", options: ["ИИ, способный делать всё как человек", "ИИ, специализирующийся на одной конкретной задаче", "Компьютер без ИИ", "Программа только для рисования"], correct: 1, explanation: "Узкий ИИ предназначен для выполнения одной конкретной задачи." },
            { q: "Как называется тип ИИ, имитирующий человеческий мозг?", options: ["Машинное обучение", "Нейронные сети", "Компьютерное зрение", "Обработка естественного языка"], correct: 1, explanation: "Нейронные сети созданы по подобию структуры человеческого мозга." },
            { q: "Почему важно не писать личные данные ИИ?", options: ["ИИ их не понимает", "ИИ может их сохранить и передать третьим лицам", "ИИ пишет только по-английски", "ИИ не работает без интернета"], correct: 1, explanation: "Чаты ИИ сохраняют данные, это угрожает конфиденциальности." },
            { q: "Что такое «галлюцинация» ИИ?", options: ["Правильный ответ ИИ", "Когда ИИ выдаёт выдуманную информацию за правду", "Когда ИИ не работает", "Когда ИИ рисует картинки"], correct: 1, explanation: "Галлюцинация — когда ИИ выдаёт выдуманную информацию за правду." },
            { q: "Какой самый эффективный способ защиты от мошенничества?", options: ["Выключить телефон", "Не верить подозрительным звонкам и проверять", "Отвечать на все звонки", "Отключить интернет"], correct: 1, explanation: "Самый эффективный способ — не верить подозрительным звонкам и проверять." }
        ],
        en: [
            { q: "What is 'Narrow AI'?", options: ["AI capable of doing everything like a human", "AI specialized in one specific task", "A computer without AI", "A program only for drawing"], correct: 1, explanation: "Narrow AI is designed to perform one specific task." },
            { q: "What is the type of AI that imitates the human brain called?", options: ["Machine Learning", "Neural Networks", "Computer Vision", "Natural Language Processing"], correct: 1, explanation: "Neural networks are built to mimic the structure of the human brain." },
            { q: "Why is it important not to write personal data to AI?", options: ["AI doesn't understand it", "AI may store it and share with third parties", "AI only writes in English", "AI doesn't work without internet"], correct: 1, explanation: "AI chats store data, which threatens privacy." },
            { q: "What is an AI 'hallucination'?", options: ["A correct AI answer", "When AI presents made-up information as truth", "When AI stops working", "When AI draws pictures"], correct: 1, explanation: "Hallucination is when AI presents made-up information as truth." },
            { q: "What is the most effective way to protect against fraud?", options: ["Turn off the phone", "Don't trust suspicious calls and verify", "Answer all calls", "Disconnect the internet"], correct: 1, explanation: "The most effective way is not to trust suspicious calls and verify." }
        ]
    }
};

let currentTestType = 'pre';
let quizState = 'name';
let quizActive = false;
let currentQuizQuestions = [];
let currentQuestionIndex = 0;
let correctAnswers = 0;
let answeredQuestions = {};

function startPreTest() { startTest('pre'); }
function startPostTest() { startTest('post'); }

function startTest(type) {
    currentTestType = type;
    quizState = 'name';
    quizActive = true;
    currentQuestionIndex = 0;
    correctAnswers = 0;
    answeredQuestions = {};
    document.getElementById('testNameStep').style.display = 'block';
    document.getElementById('testQuizStep').style.display = 'none';
    document.getElementById('testResultStep').style.display = 'none';
    updateTestNameScreen();
    const savedName = localStorage.getItem('userName') || '';
    document.getElementById('userName').value = savedName;
    document.getElementById('startTestBtn').disabled = savedName.trim().length === 0;
    showScreen('testScreen');
}

function updateTestNameScreen() {
    document.getElementById('testTitle').textContent = t(currentTestType === 'pre' ? 'preTestTitle' : 'postTestTitle');
    document.getElementById('testSubtitle').textContent = t(currentTestType === 'pre' ? 'preTestSubtitle' : 'postTestSubtitle');
    document.getElementById('startTestBtn').textContent = t('startTestBtn');
}

document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('userName');
    if (nameInput) {
        nameInput.addEventListener('input', () => {
            document.getElementById('startTestBtn').disabled = nameInput.value.trim().length === 0;
        });
        nameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && nameInput.value.trim().length > 0) beginQuiz();
        });
    }
});

function beginQuiz() {
    const name = document.getElementById('userName').value.trim();
    if (!name) return;
    localStorage.setItem('userName', name);

    currentQuestionIndex = 0;
    correctAnswers = 0;
    answeredQuestions = {};
    quizState = 'quiz';
    document.getElementById('testNameStep').style.display = 'none';
    document.getElementById('testQuizStep').style.display = 'block';
    renderQuestion();
}

function renderQuestion() {
    currentQuizQuestions = quizData[currentTestType][currentLang];
    const q = currentQuizQuestions[currentQuestionIndex];
    if (!q) return;

    document.getElementById('testProgressText').textContent =
        `${t('question')} ${currentQuestionIndex + 1} ${t('of')} ${currentQuizQuestions.length}`;
    document.getElementById('testQuestionText').textContent = q.q;

    const optionsDiv = document.getElementById('testOptions');
    optionsDiv.innerHTML = '';
    const alreadyAnswered = answeredQuestions[currentQuestionIndex];

    q.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.setAttribute('aria-label', `${String.fromCharCode(65 + i)}: ${opt}`);
        btn.innerHTML = `<span class="option-letter" aria-hidden="true">${String.fromCharCode(65 + i)}</span><span>${opt}</span>`;

        if (alreadyAnswered !== undefined) {
            btn.disabled = true;
            if (i === q.correct) btn.classList.add('correct');
            if (i === alreadyAnswered && alreadyAnswered !== q.correct) btn.classList.add('wrong');
        } else {
            btn.onclick = () => answerQuestion(i, btn);
        }
        optionsDiv.appendChild(btn);
    });

    const fb = document.getElementById('feedback');
    if (alreadyAnswered !== undefined) {
        const isCorrect = alreadyAnswered === q.correct;
        fb.className = 'feedback-box show ' + (isCorrect ? 'correct' : 'wrong');
        fb.innerHTML = `
            <div class="feedback-icon">${isCorrect ? ICONS.check : ICONS.cross}</div>
            <div class="feedback-text">
                <h4>${isCorrect ? t('correct') : t('wrong')}</h4>
                <p>${q.explanation}</p>
            </div>`;
    } else {
        fb.className = 'feedback-box';
        fb.innerHTML = '';
    }

    addSpeakButtons();
    if (autoSpeak) {
        speakText(q.q + '. ' + q.options.map((o, i) => String.fromCharCode(65 + i) + ': ' + o).join('. '));
    }
}

function answerQuestion(selectedIndex, btn) {
    const q = currentQuizQuestions[currentQuestionIndex];
    answeredQuestions[currentQuestionIndex] = selectedIndex;

    const allBtns = document.querySelectorAll('#testOptions .option-btn');
    allBtns.forEach(b => b.disabled = true);

    const isCorrect = selectedIndex === q.correct;
    if (isCorrect) {
        btn.classList.add('correct');
        correctAnswers++;
    } else {
        btn.classList.add('wrong');
        allBtns[q.correct].classList.add('correct');
    }

    const fb = document.getElementById('feedback');
    fb.className = 'feedback-box show ' + (isCorrect ? 'correct' : 'wrong');
    fb.innerHTML = `
        <div class="feedback-icon">${isCorrect ? ICONS.check : ICONS.cross}</div>
        <div class="feedback-text">
            <h4>${isCorrect ? t('correct') : t('wrong')}</h4>
            <p>${q.explanation}</p>
        </div>`;

    if (autoSpeak) {
        speakText((isCorrect ? t('correct') : t('wrong')) + '. ' + q.explanation);
    }

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < currentQuizQuestions.length) {
            renderQuestion();
            window.scrollTo(0, 0);
        } else {
            finishQuiz();
        }
    }, 2200);
}

function finishQuiz() {
    const total = currentQuizQuestions.length;
    const percent = (correctAnswers / total) * 100;
    let level = 'beginner';
    if (percent >= 80) level = 'advanced';
    else if (percent >= 50) level = 'intermediate';

    sendToSheets({
        name: localStorage.getItem('userName') || '',
        lang: currentLang,
        testType: currentTestType,
        score: correctAnswers,
        total: total,
        level: level,
        userId: getUserId()
    });

    quizState = 'result';
    document.getElementById('testQuizStep').style.display = 'none';
    document.getElementById('testResultStep').style.display = 'block';
    renderResult(correctAnswers, total, level);
}

function renderResult(score, total, level) {
    if (score === undefined) {
        total = currentQuizQuestions.length;
        score = correctAnswers;
        const percent = (score / total) * 100;
        level = percent >= 80 ? 'advanced' : percent >= 50 ? 'intermediate' : 'beginner';
    }

    const iconMap = {
        advanced: ICONS.trophy,
        intermediate: ICONS.thumbs,
        beginner: ICONS.bookBig
    };
    document.getElementById('resEmoji').innerHTML = iconMap[level] || ICONS.trophy;
    document.getElementById('resTitle').textContent = t('testDone');
    document.getElementById('resScore').textContent = `${t('scoreLabel')}: ${score} / ${total}`;

    const levelEl = document.getElementById('resLevel');
    const levelKey = 'level' + level.charAt(0).toUpperCase() + level.slice(1);
    levelEl.textContent = t(levelKey);
    levelEl.className = 'result-level level-' + level;

    document.getElementById('resDesc').textContent = t('resultSent');

    const actions = document.getElementById('resActions');
    let actionsHtml = '';
    if (currentTestType === 'pre') {
        actionsHtml += `<button class="start-btn" onclick="showScreen('catalogScreen')">${t('goToCourse')}</button>`;
    } else {
        actionsHtml += `<button class="start-btn" onclick="showScreen('homeScreen')">${t('backToHome')}</button>`;
    }
    actionsHtml += `<button class="start-btn" style="background:#b45309;" onclick="startTest('${currentTestType}')">${t('retakeTest')}</button>`;
    actions.innerHTML = actionsHtml;

    if (autoSpeak) {
        speakText(`${t('testDone')}. ${t(levelKey)}. ${t('scoreLabel')}: ${score} ${t('of')} ${total}. ${t('resultSent')}`);
    }
}

function sendToSheets(data) {
    fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).catch(err => console.error('Sheets error:', err));
}

/* =========================================================
   11. ҚОЛЖЕТІМДІЛІК: ЛУПА, ДАЛЬТОНИК, ДАУЫС
   ========================================================= */

const zoomLevels = [1, 1.25, 1.5, 2];
let currentZoomIndex = parseInt(localStorage.getItem('zoomIndex') || '0', 10);

function applyZoom() {
    document.body.classList.remove('zoom-125', 'zoom-150', 'zoom-200');
    const level = zoomLevels[currentZoomIndex];
    if (level === 1.25) document.body.classList.add('zoom-125');
    else if (level === 1.5) document.body.classList.add('zoom-150');
    else if (level === 2) document.body.classList.add('zoom-200');
    const label = document.getElementById('zoomLabel');
    if (label) label.textContent = Math.round(level * 100) + '%';
    localStorage.setItem('zoomIndex', currentZoomIndex);
}

function cycleZoom() {
    currentZoomIndex = (currentZoomIndex + 1) % zoomLevels.length;
    applyZoom();
    if (autoSpeak) speakText(t('zoomChanged') + ' ' + Math.round(zoomLevels[currentZoomIndex] * 100) + '%');
}

const daltonModes = ['normal', 'deuteranopia', 'protanopia', 'tritanopia', 'high-contrast', 'grayscale'];
const daltonLabels = {
    normal: { kk: 'Қалыпты', ru: 'Обычный', en: 'Normal' },
    deuteranopia: { kk: 'Дейтеранопия', ru: 'Дейтеранопия', en: 'Deuteranopia' },
    protanopia: { kk: 'Протанопия', ru: 'Протанопия', en: 'Protanopia' },
    tritanopia: { kk: 'Тританопия', ru: 'Тританопия', en: 'Tritanopia' },
    'high-contrast': { kk: 'Жоғары контраст', ru: 'Высокий контраст', en: 'High Contrast' },
    grayscale: { kk: 'Ақ-қара', ru: 'Чёрно-белый', en: 'Grayscale' }
};
let currentDaltonIndex = parseInt(localStorage.getItem('daltonIndex') || '0', 10);

function applyDalton() {
    document.body.classList.remove('mode-deuteranopia', 'mode-protanopia', 'mode-tritanopia', 'mode-high-contrast', 'mode-grayscale');
    const mode = daltonModes[currentDaltonIndex];
    if (mode !== 'normal') document.body.classList.add('mode-' + mode);
    const label = document.getElementById('daltonLabel');
    if (label) label.textContent = daltonLabels[mode][currentLang] || daltonLabels[mode].kk;
    localStorage.setItem('daltonIndex', currentDaltonIndex);
}

function cycleDalton() {
    currentDaltonIndex = (currentDaltonIndex + 1) % daltonModes.length;
    applyDalton();
    if (autoSpeak) {
        const mode = daltonModes[currentDaltonIndex];
        speakText(t('daltonChanged') + ' ' + (daltonLabels[mode][currentLang] || daltonLabels[mode].kk));
    }
}

let autoSpeak = localStorage.getItem('autoSpeak') === 'true';
let currentUtterance = null;

function toggleAutoSpeak() {
    autoSpeak = !autoSpeak;
    localStorage.setItem('autoSpeak', autoSpeak);
    updateSpeakButton();
    if (autoSpeak) {
        speakText(t('speakOnMessage'));
    } else {
        if (window.speechSynthesis) window.speechSynthesis.cancel();
    }
}

function updateSpeakButton() {
    const label = document.getElementById('speakLabel');
    const btn = document.getElementById('speakToggleBtn');
    if (label) {
        label.textContent = autoSpeak ? t('speakOn') : t('speakOff');
    }
    if (btn) {
        btn.classList.toggle('active', autoSpeak);
    }
}

function speakText(text) {
    if (!window.speechSynthesis || !text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const langMap = { kk: 'kk-KZ', ru: 'ru-RU', en: 'en-US' };
    utterance.lang = langMap[currentLang] || 'kk-KZ';
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;
    currentUtterance = utterance;
    window.speechSynthesis.speak(utterance);
}

function addSpeakButtons() {
    const stepContent = document.querySelector('.step-card.active .step-content');
    if (stepContent && !stepContent.querySelector('.speak-btn')) {
        const btn = document.createElement('button');
        btn.className = 'speak-btn';
        btn.innerHTML = ICONS.speaker + t('listen');
        btn.onclick = () => {
            const text = stepContent.innerText.replace(/\s+/g, ' ').trim();
            speakText(text);
            btn.classList.add('speaking');
            setTimeout(() => btn.classList.remove('speaking'), 3000);
        };
        stepContent.insertBefore(btn, stepContent.firstChild);
    }
    const testQ = document.getElementById('testQuestionText');
    if (testQ && testQ.parentElement && !testQ.parentElement.querySelector('.speak-btn')) {
        const btn = document.createElement('button');
        btn.className = 'speak-btn';
        btn.innerHTML = ICONS.speaker + t('listen');
        btn.onclick = () => {
            const q = testQ.textContent;
            const opts = Array.from(document.querySelectorAll('#testOptions .option-btn')).map((b, i) => `${String.fromCharCode(65 + i)}: ${b.innerText}`).join('. ');
            speakText(q + '. ' + opts);
            btn.classList.add('speaking');
            setTimeout(() => btn.classList.remove('speaking'), 3000);
        };
        testQ.parentElement.insertBefore(btn, testQ);
    }
    document.querySelectorAll('.lesson-card').forEach(card => {
        if (card.querySelector('.speak-btn')) return;
        const title = card.querySelector('.card-title')?.textContent || '';
        const desc = card.querySelector('.card-desc')?.textContent || '';
        const btn = document.createElement('button');
        btn.className = 'speak-btn';
        btn.innerHTML = ICONS.speaker;
        btn.style.marginBottom = '0';
        btn.style.padding = '6px 12px';
        btn.style.fontSize = '0.9em';
        btn.onclick = (e) => {
            e.stopPropagation();
            speakText(title + '. ' + desc);
        };
        card.querySelector('.card-footer')?.appendChild(btn);
    });
}

function autoSpeakCurrentScreen() {
    if (!autoSpeak) return;
    const active = document.querySelector('.screen.active');
    if (!active) return;
    const title = active.querySelector('h1');
    if (title) {
        speakText(title.textContent);
    }
}

/* =========================================================
   12. БЕТ ЖҮКТЕЛГЕНДЕ
   ========================================================= */
window.addEventListener('DOMContentLoaded', () => {
    document.documentElement.lang = currentLang;
    applyTranslations();
    updateLangButtons();
    renderCatalog();
    applyZoom();
    applyDalton();
    updateSpeakButton();
});
