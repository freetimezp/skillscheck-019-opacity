/* =========================================
   TRANSLUCENT 019
   SKILL CHECK — OPACITY & ALPHA COLORS

   Features:
   - 20 randomized questions
   - Single and multiple answers
   - Answer explanations
   - Question navigation
   - Progress tracking
   - Results and review
   - Restart challenge
   - Shared roadmap localStorage
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    /* =====================================
       01. CONFIGURATION
    ===================================== */

    const CONFIG = {
        testId: "019",
        title: "Opacity, Transparency and Alpha Colors",

        storageKey: "freetimezp:roadmap:skill-check-results:v1",
        historyLimit: 20,

        totalQuestions: 20,
    };

    /* =====================================
       02. DOM ELEMENTS
    ===================================== */

    const elements = {
        // Header / navigation
        menuToggle: document.querySelector("#menu-toggle"),
        mobileNav: document.querySelector("#mobile-nav"),
        currentYear: document.querySelector("#current-year"),

        // Start screen
        startQuizLink: document.querySelector("#start-quiz"),
        beginButton: document.querySelector("#begin-button"),
        startPanel: document.querySelector("#quiz-start-panel"),
        totalQuestions: document.querySelector("#total-questions"),

        // Quiz workspace
        quizWorkspace: document.querySelector("#quiz-workspace"),

        // Progress
        currentQuestion: document.querySelector("#current-question"),
        questionTotal: document.querySelector("#question-total"),
        progressPercentage: document.querySelector("#progress-percentage"),
        progressTrack: document.querySelector("#progress-track"),
        progressFill: document.querySelector("#progress-fill"),

        // Question
        questionCategory: document.querySelector("#question-category"),
        questionType: document.querySelector("#question-type"),
        questionTitle: document.querySelector("#question-title"),
        questionDescription: document.querySelector("#question-description"),

        questionVisual: document.querySelector("#question-visual"),
        questionVisualContent: document.querySelector(
            "#question-visual-content",
        ),

        codeExample: document.querySelector("#code-example"),
        questionCode: document.querySelector("#question-code"),

        // Answers
        answersInstruction: document.querySelector("#answers-instruction"),
        answersHint: document.querySelector("#answers-hint"),
        answersList: document.querySelector("#answers-list"),

        // Feedback
        answerFeedback: document.querySelector("#answer-feedback"),
        feedbackIndicator: document.querySelector("#feedback-indicator"),
        feedbackTitle: document.querySelector("#feedback-title"),
        feedbackText: document.querySelector("#feedback-text"),

        // Navigation
        previousButton: document.querySelector("#previous-button"),
        nextButton: document.querySelector("#next-button"),
        nextButtonLabel: document.querySelector("#next-button-label"),

        // Sidebar
        sidebarAnswered: document.querySelector("#sidebar-answered"),
        sidebarProgressFill: document.querySelector("#sidebar-progress-fill"),
        questionMap: document.querySelector("#question-map"),
        mapCount: document.querySelector("#map-count"),

        // Results
        resultsScreen: document.querySelector("#results-screen"),
        scoreRing: document.querySelector("#score-ring"),
        scoreRingProgress: document.querySelector("#score-ring-progress"),
        scorePercentage: document.querySelector("#score-percentage"),

        resultsStatus: document.querySelector("#results-status"),
        resultsTitle: document.querySelector("#results-title"),
        resultsDescription: document.querySelector("#results-description"),

        resultCorrect: document.querySelector("#result-correct"),
        resultIncorrect: document.querySelector("#result-incorrect"),
        resultTotal: document.querySelector("#result-total"),

        // Results actions
        reviewButton: document.querySelector("#review-button"),
        restartButton: document.querySelector("#restart-button"),

        // Review
        reviewSection: document.querySelector("#review-section"),
        reviewCount: document.querySelector("#review-count"),
        reviewList: document.querySelector("#review-list"),
        reviewRestartButton: document.querySelector("#review-restart-button"),

        // Accessibility
        announcement: document.querySelector("#screen-reader-announcement"),
    };

    /* =====================================
       03. QUESTION DATABASE
    ===================================== */

    const QUESTIONS = [
        /* ---------------------------------
           OPACITY
        --------------------------------- */

        {
            id: "019-01",
            category: "OPACITY",
            type: "single",

            title: "What does the CSS opacity property control?",

            description: "Choose the most accurate explanation.",

            code: `.card {
    opacity: 0.5;
}`,

            options: [
                {
                    id: "a",
                    text: "The transparency of the entire element, including its content.",
                },
                {
                    id: "b",
                    text: "Only the transparency of the element's background.",
                },
                {
                    id: "c",
                    text: "The width of the element.",
                },
                {
                    id: "d",
                    text: "The visibility of the element's border only.",
                },
            ],

            correct: ["a"],

            explanation:
                "The opacity property affects the entire element and everything rendered inside it, including text, images, borders and child elements.",
        },

        {
            id: "019-02",
            category: "OPACITY",
            type: "single",

            title: "Which opacity value makes an element completely opaque?",

            description: "Remember the standard opacity range.",

            options: [
                { id: "a", text: "0" },
                { id: "b", text: "0.25" },
                { id: "c", text: "0.5" },
                { id: "d", text: "1" },
            ],

            correct: ["d"],

            explanation:
                "An opacity value of 1 means fully opaque. A value of 0 means fully transparent.",
        },

        {
            id: "019-03",
            category: "OPACITY",
            type: "single",

            title: "What happens when opacity is set to 0?",

            description: "Consider both visual appearance and document layout.",

            code: `.message {
    opacity: 0;
}`,

            options: [
                { id: "a", text: "The element is removed from the document." },
                {
                    id: "b",
                    text: "The element becomes invisible but still occupies its layout space.",
                },
                { id: "c", text: "The element becomes fully opaque." },
                {
                    id: "d",
                    text: "The element automatically receives display: none.",
                },
            ],

            correct: ["b"],

            explanation:
                "Opacity 0 makes the element fully transparent, but it remains in the document flow and normally continues to occupy layout space. It can still receive pointer events unless other styles change that behavior.",
        },

        {
            id: "019-04",
            category: "OPACITY",
            type: "multiple",

            title: "Which parts are affected by opacity on a parent element?",

            description: "Select all correct answers.",

            code: `.card {
    opacity: 0.6;
}`,

            options: [
                { id: "a", text: "The background of the card." },
                { id: "b", text: "Text inside the card." },
                { id: "c", text: "Images inside the card." },
                { id: "d", text: "The card's border." },
                { id: "e", text: "Only the background color." },
            ],

            correct: ["a", "b", "c", "d"],

            explanation:
                "Opacity is applied to the rendered element as a whole. Its background, border, text and child content are all affected. It does not target only the background.",
        },

        {
            id: "019-05",
            category: "OPACITY",
            type: "single",

            title: "What is the valid range for the CSS opacity property?",

            description: "Choose the standard numeric range.",

            options: [
                { id: "a", text: "0 to 10" },
                { id: "b", text: "0 to 100" },
                { id: "c", text: "0 to 1" },
                { id: "d", text: "-1 to 1" },
            ],

            correct: ["c"],

            explanation:
                "The standard numeric range is 0 to 1. Modern CSS also allows percentage values, such as opacity: 50%, which is equivalent to 0.5.",
        },

        /* ---------------------------------
           TRANSPARENCY
        --------------------------------- */

        {
            id: "019-06",
            category: "TRANSPARENCY",
            type: "single",

            title: "What is the main difference between opacity and an alpha color?",

            description: "Think about the scope of each property.",

            options: [
                {
                    id: "a",
                    text: "They always affect exactly the same parts of an element.",
                },
                {
                    id: "b",
                    text: "Opacity affects the whole element, while alpha affects a specific color value.",
                },
                {
                    id: "c",
                    text: "Alpha can only be used with images.",
                },
                {
                    id: "d",
                    text: "Opacity changes the RGB color channels.",
                },
            ],

            correct: ["b"],

            explanation:
                "Opacity affects the rendered element and its contents. An alpha channel in a color value controls the transparency of that particular color, such as a background or text color.",
        },

        {
            id: "019-07",
            category: "TRANSPARENCY",
            type: "single",

            title: "Which CSS keyword represents a fully transparent color?",

            description: "Choose the correct CSS color keyword.",

            options: [
                { id: "a", text: "invisible" },
                { id: "b", text: "hidden" },
                { id: "c", text: "transparent" },
                { id: "d", text: "none" },
            ],

            correct: ["c"],

            explanation:
                "The transparent keyword represents a fully transparent color. It is equivalent to a color with zero alpha.",
        },

        {
            id: "019-08",
            category: "TRANSPARENCY",
            type: "single",

            title: "Which technique lets you make a background transparent without fading the text above it?",

            description:
                "You want the background to be translucent while the text stays fully opaque.",

            options: [
                { id: "a", text: "Set opacity: 0.5 on the entire container." },
                {
                    id: "b",
                    text: "Use an alpha value in the background color.",
                },
                { id: "c", text: "Set visibility: hidden on the text." },
                { id: "d", text: "Use filter: grayscale(100%)." },
            ],

            correct: ["b"],

            explanation:
                "Use a color with alpha transparency, such as background-color: rgb(20 30 40 / 50%). This changes the background color's transparency without directly reducing the opacity of the text.",
        },

        {
            id: "019-09",
            category: "TRANSPARENCY",
            type: "multiple",

            title: "Which statements about opacity are correct?",

            description: "Select all statements that are true.",

            options: [
                {
                    id: "a",
                    text: "An element with opacity: 0 can still occupy layout space.",
                },
                {
                    id: "b",
                    text: "Opacity can create a stacking context when its value is less than 1.",
                },
                {
                    id: "c",
                    text: "Opacity only affects background colors.",
                },
                {
                    id: "d",
                    text: "Opacity affects the rendered appearance of child content.",
                },
                {
                    id: "e",
                    text: "Opacity: 1 means fully transparent.",
                },
            ],

            correct: ["a", "b", "d"],

            explanation:
                "Opacity 0 does not remove an element from layout. An element with opacity less than 1 creates a stacking context, and its rendered content is affected. Opacity 1 is fully opaque.",
        },

        {
            id: "019-10",
            category: "TRANSPARENCY",
            type: "single",

            title: "What does the CSS color value transparent represent?",

            description: "Think about its alpha channel.",

            code: `background-color: transparent;`,

            options: [
                { id: "a", text: "A fully opaque white color." },
                { id: "b", text: "A fully transparent color." },
                { id: "c", text: "A color with 50% opacity." },
                { id: "d", text: "A color that cannot be rendered." },
            ],

            correct: ["b"],

            explanation:
                "The transparent keyword represents a fully transparent color, conventionally equivalent to transparent black with an alpha value of zero.",
        },

        /* ---------------------------------
           RGBA / HSLA
        --------------------------------- */

        {
            id: "019-11",
            category: "RGBA",
            type: "single",

            title: "What does the A represent in RGBA?",

            description: "RGBA extends the RGB color model.",

            options: [
                { id: "a", text: "Appearance" },
                { id: "b", text: "Adjustment" },
                { id: "c", text: "Alpha" },
                { id: "d", text: "Amount" },
            ],

            correct: ["c"],

            explanation:
                "A stands for alpha. It represents the transparency of the color.",
        },

        {
            id: "019-12",
            category: "RGBA",
            type: "single",

            title: "What does an alpha value of 0.5 represent?",

            description: "Assume the alpha value is expressed as a decimal.",

            code: `rgba(255, 100, 80, 0.5)`,

            options: [
                { id: "a", text: "50% transparent / 50% opaque." },
                { id: "b", text: "Fully transparent." },
                { id: "c", text: "Fully opaque." },
                { id: "d", text: "50% brighter." },
            ],

            correct: ["a"],

            explanation:
                "An alpha value of 0.5 means the color is 50% opaque and 50% transparent.",
        },

        {
            id: "019-13",
            category: "RGBA",
            type: "single",

            title: "Which modern CSS color syntax correctly defines a red color with 40% alpha?",

            description: "Choose the modern space-separated RGB syntax.",

            options: [
                { id: "a", text: "rgb(255, 0, 0, 40)" },
                { id: "b", text: "rgb(255 0 0 / 40%)" },
                { id: "c", text: "rgb(255 / 0 / 0 / 40%)" },
                { id: "d", text: "rgb(255 0 0 40)" },
            ],

            correct: ["b"],

            explanation:
                "Modern CSS supports the space-separated RGB syntax with a slash before the alpha value: rgb(255 0 0 / 40%).",
        },

        {
            id: "019-14",
            category: "HSLA",
            type: "single",

            title: "What does the H represent in HSLA?",

            description: "HSLA is based on the HSL color model plus alpha.",

            options: [
                { id: "a", text: "Height" },
                { id: "b", text: "Highlight" },
                { id: "c", text: "Hue" },
                { id: "d", text: "Heat" },
            ],

            correct: ["c"],

            explanation:
                "H stands for hue. HSL represents hue, saturation and lightness, while the A in HSLA represents alpha.",
        },

        {
            id: "019-15",
            category: "RGBA / HSLA",
            type: "multiple",

            title: "Which CSS color formats can include alpha transparency?",

            description: "Select every valid format.",

            options: [
                { id: "a", text: "RGBA" },
                { id: "b", text: "HSLA" },
                { id: "c", text: "Eight-digit HEX" },
                { id: "d", text: "Three-digit HEX only" },
                { id: "e", text: "Modern RGB with slash alpha syntax" },
            ],

            correct: ["a", "b", "c", "e"],

            explanation:
                "RGBA, HSLA, eight-digit hexadecimal colors and modern RGB/HSL syntax support alpha transparency. Three-digit HEX has no separate alpha channel.",
        },

        /* ---------------------------------
           HEX ALPHA
        --------------------------------- */

        {
            id: "019-16",
            category: "HEX ALPHA",
            type: "single",

            title: "What does the final pair of digits represent in an eight-digit HEX color?",

            description: "Read the color from left to right.",

            code: `#FF6B4A80`,

            options: [
                { id: "a", text: "Red and green channels." },
                { id: "b", text: "The alpha channel." },
                { id: "c", text: "The blue channel." },
                { id: "d", text: "The brightness level." },
            ],

            correct: ["b"],

            explanation:
                "In #RRGGBBAA, the first six digits define RGB and the final two digits define alpha.",
        },

        {
            id: "019-17",
            category: "HEX ALPHA",
            type: "single",

            title: "Which eight-digit HEX value represents a fully transparent color?",

            description: "The final two digits control alpha.",

            options: [
                { id: "a", text: "#FF0000FF" },
                { id: "b", text: "#00FF00AA" },
                { id: "c", text: "#0000FFFF" },
                { id: "d", text: "#FF000000" },
            ],

            correct: ["d"],

            explanation:
                "The final pair 00 represents zero alpha, making the color fully transparent. FF represents fully opaque.",
        },

        {
            id: "019-18",
            category: "HEX ALPHA",
            type: "single",

            title: "What does FF represent in the alpha portion of an eight-digit HEX color?",

            description: "Remember the hexadecimal alpha range.",

            options: [
                { id: "a", text: "Fully transparent." },
                { id: "b", text: "Approximately 50% opaque." },
                { id: "c", text: "Fully opaque." },
                { id: "d", text: "Invalid alpha." },
            ],

            correct: ["c"],

            explanation:
                "FF is the maximum 8-bit hexadecimal value (255), representing full opacity. 00 represents full transparency.",
        },

        {
            id: "019-19",
            category: "HEX ALPHA",
            type: "single",

            title: "Which HEX color is approximately 50% opaque?",

            description:
                "Choose the value with an alpha channel close to half of its maximum.",

            options: [
                { id: "a", text: "#FF6B4A00" },
                { id: "b", text: "#FF6B4A80" },
                { id: "c", text: "#FF6B4AFF" },
                { id: "d", text: "#FF6B4A10" },
            ],

            correct: ["b"],

            explanation:
                "80 in hexadecimal is 128 in decimal. That is approximately half of the maximum 255, so the color is approximately 50% opaque.",
        },

        {
            id: "019-20",
            category: "FINAL CHALLENGE",
            type: "multiple",

            title: "You need a translucent card background while keeping its text fully visible. Which solutions can achieve this?",

            description: "Select all suitable approaches.",

            code: `.card {
    /* Your task:
       translucent background,
       fully opaque text.
    */
}`,

            options: [
                {
                    id: "a",
                    text: "background-color: rgb(20 30 40 / 60%);",
                },
                {
                    id: "b",
                    text: "background-color: rgba(20, 30, 40, 0.6);",
                },
                {
                    id: "c",
                    text: "opacity: 0.6 on the entire card.",
                },
                {
                    id: "d",
                    text: "background-color: transparent;",
                },
                {
                    id: "e",
                    text: "Use an eight-digit HEX background color with an alpha channel.",
                },
            ],

            correct: ["a", "b", "e"],

            explanation:
                "An alpha color controls only the background color, leaving the text fully opaque. An eight-digit HEX color can do the same. Setting opacity on the entire card also fades the text, so it is not suitable for this requirement.",
        },
    ];

    /* =====================================
       04. QUIZ STATE
    ===================================== */

    let questions = [];

    let currentIndex = 0;

    let selectedAnswers = {};
    let checkedAnswers = {};

    let resultSaved = false;
    let quizStarted = false;
    let quizFinished = false;

    /* =====================================
       05. GENERAL HELPERS
    ===================================== */

    const padNumber = (number) => {
        return String(number).padStart(2, "0");
    };

    const shuffleArray = (array) => {
        const shuffled = [...array];

        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }

        return shuffled;
    };

    const announce = (message) => {
        if (!elements.announcement) return;

        elements.announcement.textContent = "";

        requestAnimationFrame(() => {
            elements.announcement.textContent = message;
        });
    };

    const scrollToQuiz = () => {
        document.querySelector("#quiz")?.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                .matches
                ? "auto"
                : "smooth",
            block: "start",
        });
    };

    /* =====================================
       06. MOBILE NAVIGATION
    ===================================== */

    const closeMobileNav = () => {
        if (!elements.mobileNav || !elements.menuToggle) return;

        elements.mobileNav.hidden = true;

        elements.menuToggle.setAttribute("aria-expanded", "false");
        elements.menuToggle.setAttribute("aria-label", "Open navigation");
    };

    const toggleMobileNav = () => {
        if (!elements.mobileNav || !elements.menuToggle) return;

        const isOpen = !elements.mobileNav.hidden;

        elements.mobileNav.hidden = isOpen;

        elements.menuToggle.setAttribute("aria-expanded", String(!isOpen));

        elements.menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Open navigation" : "Close navigation",
        );
    };

    if (elements.menuToggle && elements.mobileNav) {
        elements.menuToggle.addEventListener("click", toggleMobileNav);

        elements.mobileNav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeMobileNav);
        });

        document.addEventListener("click", (event) => {
            const clickedInsideNav = elements.mobileNav.contains(event.target);
            const clickedToggle = elements.menuToggle.contains(event.target);

            if (!clickedInsideNav && !clickedToggle) {
                closeMobileNav();
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeMobileNav();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 760) {
                closeMobileNav();
            }
        });
    }

    /* =====================================
       07. FOOTER YEAR
    ===================================== */

    if (elements.currentYear) {
        elements.currentYear.textContent = new Date().getFullYear();
    }

    /* =====================================
       08. INITIALIZE QUESTION COUNTS
    ===================================== */

    if (elements.totalQuestions) {
        elements.totalQuestions.textContent = CONFIG.totalQuestions;
    }

    if (elements.questionTotal) {
        elements.questionTotal.textContent = CONFIG.totalQuestions;
    }

    if (elements.resultTotal) {
        elements.resultTotal.textContent = CONFIG.totalQuestions;
    }

    /* =====================================
       09. PREPARE QUESTIONS
    ===================================== */

    const prepareQuestions = () => {
        return shuffleArray(QUESTIONS).map((question) => {
            return {
                ...question,

                options: shuffleArray(question.options),

                correct: [...question.correct],
            };
        });
    };

    /* =====================================
       10. GET CURRENT QUESTION
    ===================================== */

    const getCurrentQuestion = () => {
        return questions[currentIndex];
    };

    /* =====================================
       11. GET ANSWER STATE
    ===================================== */

    const getSelectedAnswers = (question) => {
        return selectedAnswers[question.id] || [];
    };

    const isQuestionChecked = (question) => {
        return Boolean(checkedAnswers[question.id]);
    };

    const isAnswerCorrect = (question) => {
        const selected = getSelectedAnswers(question);
        const correct = question.correct;

        if (selected.length !== correct.length) {
            return false;
        }

        return correct.every((id) => selected.includes(id));
    };

    const getAnsweredCount = () => {
        return Object.keys(checkedAnswers).length;
    };

    /* =====================================
       12. BUILD QUESTION MAP
    ===================================== */

    const buildQuestionMap = () => {
        if (!elements.questionMap) return;

        elements.questionMap.innerHTML = "";

        questions.forEach((question, index) => {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "question-map-item";

            button.textContent = padNumber(index + 1);

            button.setAttribute("aria-label", `Go to question ${index + 1}`);

            button.addEventListener("click", () => {
                goToQuestion(index);
            });

            elements.questionMap.appendChild(button);
        });
    };

    /* =====================================
       13. UPDATE QUESTION MAP
    ===================================== */

    const updateQuestionMap = () => {
        if (!elements.questionMap) return;

        const buttons =
            elements.questionMap.querySelectorAll(".question-map-item");

        buttons.forEach((button, index) => {
            const question = questions[index];

            const isCurrent = index === currentIndex;
            const isAnswered = isQuestionChecked(question);
            const isCorrect = isAnswered && isAnswerCorrect(question);
            const isIncorrect = isAnswered && !isCorrect;

            button.classList.toggle("is-current", isCurrent);
            button.classList.toggle("is-answered", isAnswered);
            button.classList.toggle("is-correct", isCorrect);
            button.classList.toggle("is-incorrect", isIncorrect);

            button.setAttribute("aria-current", isCurrent ? "step" : "false");

            let status = "not answered";

            if (isCorrect) status = "correct";
            if (isIncorrect) status = "incorrect";

            button.setAttribute(
                "aria-label",
                `Question ${index + 1}, ${status}${isCurrent ? ", current" : ""}`,
            );
        });

        if (elements.mapCount) {
            elements.mapCount.textContent = `${padNumber(getAnsweredCount())} / ${padNumber(CONFIG.totalQuestions)}`;
        }
    };

    /* =====================================
       14. UPDATE PROGRESS
    ===================================== */

    const updateProgress = () => {
        const answered = getAnsweredCount();

        const percentage = Math.round((answered / CONFIG.totalQuestions) * 100);

        if (elements.currentQuestion) {
            elements.currentQuestion.textContent = padNumber(currentIndex + 1);
        }

        if (elements.questionTotal) {
            elements.questionTotal.textContent = CONFIG.totalQuestions;
        }

        if (elements.progressPercentage) {
            elements.progressPercentage.textContent = `${percentage}% COMPLETED`;
        }

        if (elements.progressFill) {
            elements.progressFill.style.width = `${percentage}%`;
        }

        if (elements.progressTrack) {
            elements.progressTrack.setAttribute("aria-valuenow", percentage);
        }

        if (elements.sidebarAnswered) {
            elements.sidebarAnswered.textContent = answered;
        }

        if (elements.sidebarProgressFill) {
            elements.sidebarProgressFill.style.width = `${percentage}%`;
        }

        updateQuestionMap();
    };

    /* =====================================
       15. RENDER QUESTION VISUAL
    ===================================== */

    const renderQuestionVisual = (question) => {
        if (!elements.questionVisual || !elements.questionVisualContent) {
            return;
        }

        elements.questionVisualContent.innerHTML = "";

        if (!question.visual) {
            elements.questionVisual.hidden = true;
            return;
        }

        // Visual markup is authored inside this question database.
        elements.questionVisualContent.innerHTML = question.visual;

        elements.questionVisual.hidden = false;
    };

    /* =====================================
       16. RENDER CODE EXAMPLE
    ===================================== */

    const renderCodeExample = (question) => {
        if (!elements.codeExample || !elements.questionCode) {
            return;
        }

        if (!question.code) {
            elements.codeExample.hidden = true;
            elements.questionCode.textContent = "";
            return;
        }

        elements.questionCode.textContent = question.code;
        elements.codeExample.hidden = false;
    };

    /* =====================================
       17. RENDER ANSWER OPTIONS
    ===================================== */

    const renderAnswers = (question) => {
        if (!elements.answersList) return;

        elements.answersList.innerHTML = "";

        const selected = getSelectedAnswers(question);
        const checked = isQuestionChecked(question);

        question.options.forEach((option, index) => {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "answer-option";

            button.setAttribute(
                "aria-pressed",
                String(selected.includes(option.id)),
            );

            const marker = document.createElement("span");
            marker.className = "answer-marker";

            const markerText =
                question.type === "multiple"
                    ? selected.includes(option.id)
                        ? "✓"
                        : ""
                    : String.fromCharCode(65 + index);

            marker.textContent = markerText;

            const answerText = document.createElement("span");
            answerText.className = "answer-text";
            answerText.textContent = option.text;

            button.append(marker, answerText);

            if (selected.includes(option.id)) {
                button.classList.add("is-selected");
            }

            if (checked) {
                button.disabled = true;

                const isCorrectOption = question.correct.includes(option.id);
                const isSelected = selected.includes(option.id);

                if (isCorrectOption) {
                    button.classList.add("is-correct");
                } else if (isSelected) {
                    button.classList.add("is-incorrect");
                }

                if (isCorrectOption) {
                    const status = document.createElement("span");

                    status.className = "answer-status";
                    status.textContent = "CORRECT";

                    button.appendChild(status);
                }
            } else {
                button.addEventListener("click", () => {
                    selectAnswer(option.id);
                });
            }

            elements.answersList.appendChild(button);
        });
    };

    /* =====================================
       18. RENDER FEEDBACK
    ===================================== */

    const renderFeedback = (question) => {
        if (!elements.answerFeedback) return;

        const checked = isQuestionChecked(question);

        if (!checked) {
            elements.answerFeedback.hidden = true;
            elements.answerFeedback.classList.remove("is-incorrect");
            return;
        }

        const correct = isAnswerCorrect(question);

        elements.answerFeedback.hidden = false;

        elements.answerFeedback.classList.toggle("is-incorrect", !correct);

        if (elements.feedbackTitle) {
            elements.feedbackTitle.textContent = correct
                ? "Correct answer!"
                : "Not quite — keep learning.";
        }

        if (elements.feedbackText) {
            elements.feedbackText.textContent = question.explanation;
        }

        if (elements.feedbackIndicator) {
            elements.feedbackIndicator.textContent = correct ? "✓" : "!";
        }
    };

    /* =====================================
       19. UPDATE QUESTION CONTROLS
    ===================================== */

    const updateQuestionControls = (question) => {
        const selected = getSelectedAnswers(question);
        const checked = isQuestionChecked(question);

        if (elements.previousButton) {
            elements.previousButton.disabled = currentIndex === 0;
        }

        if (elements.nextButton) {
            elements.nextButton.disabled = !checked && selected.length === 0;
        }

        if (elements.nextButtonLabel) {
            if (!checked) {
                elements.nextButtonLabel.textContent =
                    question.type === "multiple"
                        ? "Check answers"
                        : "Check answer";
            } else if (currentIndex === questions.length - 1) {
                elements.nextButtonLabel.textContent = "Finish challenge";
            } else {
                elements.nextButtonLabel.textContent = "Next question";
            }
        }
    };

    /* =====================================
       20. RENDER COMPLETE QUESTION
    ===================================== */

    const renderQuestion = () => {
        const question = getCurrentQuestion();

        if (!question) return;

        // Question metadata
        elements.questionCategory.textContent = question.category;

        elements.questionType.textContent =
            question.type === "multiple" ? "MULTIPLE ANSWERS" : "SINGLE ANSWER";

        // Question content
        elements.questionTitle.textContent = question.title;
        elements.questionDescription.textContent = question.description;

        // Optional examples
        renderQuestionVisual(question);
        renderCodeExample(question);

        // Answers and feedback
        if (elements.answersInstruction) {
            elements.answersInstruction.textContent =
                question.type === "multiple"
                    ? "SELECT ALL CORRECT ANSWERS"
                    : "SELECT ONE ANSWER";
        }

        if (elements.answersHint) {
            elements.answersHint.textContent =
                question.type === "multiple"
                    ? "More than one answer may be correct"
                    : "Choose one option";
        }

        renderAnswers(question);
        renderFeedback(question);

        updateQuestionControls(question);
        updateProgress();
    };

    /* =====================================
       21. SELECT ANSWER
    ===================================== */

    const selectAnswer = (optionId) => {
        if (quizFinished) return;

        const question = getCurrentQuestion();

        if (!question || isQuestionChecked(question)) return;

        const current = getSelectedAnswers(question);

        if (question.type === "single") {
            selectedAnswers[question.id] = [optionId];
        } else {
            const exists = current.includes(optionId);

            selectedAnswers[question.id] = exists
                ? current.filter((id) => id !== optionId)
                : [...current, optionId];
        }

        renderAnswers(question);
        updateQuestionControls(question);
    };

    /* =====================================
       22. CHECK ANSWER
    ===================================== */

    const checkAnswer = () => {
        const question = getCurrentQuestion();

        if (!question || isQuestionChecked(question)) return false;

        const selected = getSelectedAnswers(question);

        if (selected.length === 0) return false;

        checkedAnswers[question.id] = true;

        renderAnswers(question);
        renderFeedback(question);
        updateQuestionControls(question);
        updateProgress();

        const correct = isAnswerCorrect(question);

        announce(
            correct
                ? "Correct answer."
                : "Incorrect answer. Explanation available.",
        );

        return true;
    };

    /* =====================================
       23. QUESTION NAVIGATION
    ===================================== */

    const goToQuestion = (index) => {
        if (index < 0 || index >= questions.length || quizFinished) {
            return;
        }

        currentIndex = index;

        renderQuestion();
    };

    const goToNextQuestion = () => {
        const question = getCurrentQuestion();

        if (!question) return;

        // First click checks the current answer.
        if (!isQuestionChecked(question)) {
            checkAnswer();
            return;
        }

        // If this is the final question, ensure all questions
        // have been answered before completing the challenge.
        if (currentIndex === questions.length - 1) {
            const unansweredIndex = questions.findIndex(
                (item) => !isQuestionChecked(item),
            );

            if (unansweredIndex !== -1) {
                currentIndex = unansweredIndex;

                renderQuestion();

                announce(
                    `Question ${unansweredIndex + 1} still needs an answer.`,
                );

                return;
            }

            finishQuiz();
            return;
        }

        goToQuestion(currentIndex + 1);
    };

    const goToPreviousQuestion = () => {
        if (currentIndex > 0) {
            goToQuestion(currentIndex - 1);
        }
    };

    /* =====================================
       24. CALCULATE RESULTS
    ===================================== */

    const calculateResults = () => {
        let correct = 0;

        questions.forEach((question) => {
            if (isAnswerCorrect(question)) {
                correct++;
            }
        });

        const total = questions.length;

        const percentage = Math.round((correct / total) * 100);

        return {
            score: correct,
            total,
            percentage,
            incorrect: total - correct,
        };
    };

    /* =====================================
       25. ROADMAP STORAGE
    ===================================== */

    const readRoadmapStorage = () => {
        try {
            const raw = localStorage.getItem(CONFIG.storageKey);

            if (!raw) {
                return {
                    schemaVersion: 1,
                    updatedAt: null,
                    tests: {},
                };
            }

            const parsed = JSON.parse(raw);

            if (
                !parsed ||
                typeof parsed !== "object" ||
                Array.isArray(parsed)
            ) {
                throw new Error("Invalid roadmap storage format.");
            }

            return {
                schemaVersion: 1,
                updatedAt: parsed.updatedAt || null,

                tests:
                    parsed.tests &&
                    typeof parsed.tests === "object" &&
                    !Array.isArray(parsed.tests)
                        ? parsed.tests
                        : {},
            };
        } catch (error) {
            console.warn(
                "[TRANSLUCENT] Could not read roadmap results:",
                error,
            );

            return {
                schemaVersion: 1,
                updatedAt: null,
                tests: {},
            };
        }
    };

    /* =====================================
       26. SAVE RESULT TO ROADMAP
    ===================================== */

    const saveResult = (results) => {
        if (resultSaved) return;

        const completedAt = new Date().toISOString();

        const attempt = {
            score: results.score,
            total: results.total,
            percentage: results.percentage,
            completedAt,
        };

        try {
            // Read existing data first.
            // This preserves all previously completed tests.
            const data = readRoadmapStorage();

            const existing = data.tests[CONFIG.testId] || {};

            const previousHistory = Array.isArray(existing.history)
                ? existing.history
                : [];

            const previousAttempts = Number(existing.attempts) || 0;

            const previousBest = existing.best || null;

            // Compare the new result with the previous best.
            const isBetter =
                !previousBest ||
                results.percentage > Number(previousBest.percentage) ||
                (results.percentage === Number(previousBest.percentage) &&
                    results.score > Number(previousBest.score));

            const best = isBetter ? attempt : previousBest;

            // Add this attempt to the history.
            const history = [...previousHistory, attempt].slice(
                -CONFIG.historyLimit,
            );

            // Update only this test ID.
            data.tests[CONFIG.testId] = {
                testId: CONFIG.testId,
                title: CONFIG.title,

                attempts: previousAttempts + 1,

                latest: attempt,
                best,
                history,
            };

            data.schemaVersion = 1;
            data.updatedAt = completedAt;

            localStorage.setItem(CONFIG.storageKey, JSON.stringify(data));

            resultSaved = true;

            console.info(
                "[TRANSLUCENT] Result saved to roadmap:",
                data.tests[CONFIG.testId],
            );
        } catch (error) {
            console.error(
                "[TRANSLUCENT] Could not save roadmap result:",
                error,
            );

            announce(
                "Your result is displayed, but browser storage could not save it.",
            );
        }
    };

    /* =====================================
       27. RESULTS MESSAGE
    ===================================== */

    const getResultsMessage = (percentage) => {
        if (percentage === 100) {
            return {
                status: "PERFECT SCORE",
                title: "Absolutely brilliant.",
                description:
                    "You understand opacity and alpha colors exceptionally well.",
            };
        }

        if (percentage >= 85) {
            return {
                status: "EXCELLENT RESULT",
                title: "Beautifully done.",
                description:
                    "You have a strong understanding of transparency and CSS color formats.",
            };
        }

        if (percentage >= 70) {
            return {
                status: "GOOD PROGRESS",
                title: "You're getting there.",
                description:
                    "You understand most of the concepts. Review a few details to strengthen your knowledge.",
            };
        }

        if (percentage >= 50) {
            return {
                status: "KEEP PRACTICING",
                title: "A solid start.",
                description:
                    "Some concepts are clear, but a little more practice will help you master the details.",
            };
        }

        return {
            status: "LEARNING IN PROGRESS",
            title: "Every layer counts.",
            description:
                "Take another look at the explanations and try the challenge again. Practice makes progress.",
        };
    };

    /* =====================================
       28. ANIMATE SCORE RING
    ===================================== */

    const animateScoreRing = (percentage) => {
        if (!elements.scoreRingProgress) return;

        const circumference = 490.09;

        const offset = circumference - (percentage / 100) * circumference;

        elements.scoreRingProgress.style.strokeDashoffset = circumference;

        requestAnimationFrame(() => {
            elements.scoreRingProgress.style.strokeDashoffset = offset;
        });
    };

    /* =====================================
       29. RENDER RESULTS
    ===================================== */

    const renderResults = (results) => {
        const message = getResultsMessage(results.percentage);

        elements.scorePercentage.textContent = `${results.percentage}%`;

        elements.resultsStatus.textContent = message.status;
        elements.resultsTitle.textContent = message.title;
        elements.resultsDescription.textContent = message.description;

        elements.resultCorrect.textContent = results.score;
        elements.resultIncorrect.textContent = results.incorrect;
        elements.resultTotal.textContent = results.total;

        elements.quizWorkspace.hidden = true;
        elements.startPanel.hidden = true;
        elements.resultsScreen.hidden = false;

        if (elements.reviewSection) {
            elements.reviewSection.hidden = true;
        }

        animateScoreRing(results.percentage);

        elements.resultsScreen.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                .matches
                ? "auto"
                : "smooth",
            block: "start",
        });
    };

    /* =====================================
       30. FINISH QUIZ
    ===================================== */

    const finishQuiz = () => {
        if (quizFinished) return;

        const unanswered = questions.some(
            (question) => !isQuestionChecked(question),
        );

        if (unanswered) return;

        quizFinished = true;

        const results = calculateResults();

        // Save the attempt only once.
        saveResult(results);

        renderResults(results);

        announce(
            `Challenge completed. Your score is ${results.percentage} percent.`,
        );

        console.info("[TRANSLUCENT] Quiz completed:", results);
    };

    /* =====================================
       31. REVIEW ANSWERS
    ===================================== */

    const createReviewCard = (question, index) => {
        const correct = isAnswerCorrect(question);
        const selected = getSelectedAnswers(question);

        const card = document.createElement("article");

        card.className = "review-card";

        if (!correct) {
            card.classList.add("is-incorrect");
        }

        // Card heading
        const top = document.createElement("div");
        top.className = "review-card-top";

        const number = document.createElement("span");
        number.className = "review-question-number";
        number.textContent = `QUESTION ${padNumber(index + 1)}`;

        const status = document.createElement("span");
        status.className = "review-status";
        status.textContent = correct ? "CORRECT" : "INCORRECT";

        top.append(number, status);

        // Question title
        const title = document.createElement("h4");
        title.textContent = question.title;

        // Find answer labels
        const selectedLabels = question.options
            .filter((option) => selected.includes(option.id))
            .map((option) => option.text);

        const correctLabels = question.options
            .filter((option) => question.correct.includes(option.id))
            .map((option) => option.text);

        // User answer
        const userAnswer = document.createElement("p");
        userAnswer.className = "review-answer";

        const userLabel = document.createElement("strong");
        userLabel.textContent = "Your answer: ";

        userAnswer.appendChild(userLabel);

        userAnswer.appendChild(
            document.createTextNode(
                selectedLabels.length
                    ? selectedLabels.join(" / ")
                    : "No answer",
            ),
        );

        // Correct answer
        const correctAnswer = document.createElement("p");
        correctAnswer.className = "review-answer";

        const correctLabel = document.createElement("strong");
        correctLabel.textContent = "Correct answer: ";

        correctAnswer.appendChild(correctLabel);

        correctAnswer.appendChild(
            document.createTextNode(correctLabels.join(" / ")),
        );

        // Explanation
        const explanation = document.createElement("p");
        explanation.className = "review-explanation";
        explanation.textContent = question.explanation;

        card.append(top, title, userAnswer, correctAnswer, explanation);

        return card;
    };

    const renderReview = () => {
        if (!elements.reviewList) return;

        elements.reviewList.innerHTML = "";

        questions.forEach((question, index) => {
            const card = createReviewCard(question, index);

            elements.reviewList.appendChild(card);
        });

        if (elements.reviewCount) {
            elements.reviewCount.textContent = `${questions.length} QUESTIONS`;
        }
    };

    const toggleReview = () => {
        if (!elements.reviewSection) return;

        const isHidden = elements.reviewSection.hidden;

        if (isHidden) {
            renderReview();

            elements.reviewSection.hidden = false;

            elements.reviewButton.textContent = "Hide review";

            elements.reviewSection.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                    .matches
                    ? "auto"
                    : "smooth",
                block: "start",
            });
        } else {
            elements.reviewSection.hidden = true;

            elements.reviewButton.innerHTML = `<span>Review answers</span><span class="button-arrow" aria-hidden="true">→</span>`;
        }
    };

    /* =====================================
       32. RESTART QUIZ
    ===================================== */

    const restartQuiz = () => {
        // Create a new random question order.
        questions = prepareQuestions();

        // Clear previous attempt state.
        currentIndex = 0;

        selectedAnswers = {};
        checkedAnswers = {};

        resultSaved = false;

        quizStarted = false;
        quizFinished = false;

        // Display start panel.
        elements.startPanel.hidden = false;
        elements.quizWorkspace.hidden = true;
        elements.resultsScreen.hidden = true;

        elements.reviewSection.hidden = true;

        // Reset result ring.
        if (elements.scoreRingProgress) {
            elements.scoreRingProgress.style.strokeDashoffset = 490.09;
        }

        if (elements.reviewButton) {
            elements.reviewButton.innerHTML = `<span>Review answers</span><span class="button-arrow" aria-hidden="true">→</span>`;
        }

        buildQuestionMap();
        updateProgress();

        scrollToQuiz();

        announce("Challenge restarted. Ready for a new attempt.");
    };

    /* =====================================
       33. START QUIZ
    ===================================== */

    const startQuiz = () => {
        if (quizStarted && !quizFinished) return;

        quizStarted = true;
        quizFinished = false;

        questions = prepareQuestions();

        currentIndex = 0;

        selectedAnswers = {};
        checkedAnswers = {};

        buildQuestionMap();

        elements.startPanel.hidden = true;
        elements.resultsScreen.hidden = true;
        elements.quizWorkspace.hidden = false;

        renderQuestion();

        announce("Skill check started. Question one.");

        scrollToQuiz();
    };

    /* =====================================
       34. EVENT LISTENERS
    ===================================== */

    // Start quiz
    if (elements.beginButton) {
        elements.beginButton.addEventListener("click", startQuiz);
    }

    if (elements.startQuizLink) {
        elements.startQuizLink.addEventListener("click", (event) => {
            event.preventDefault();

            if (!quizStarted || quizFinished) {
                scrollToQuiz();
                return;
            }

            scrollToQuiz();
        });
    }

    // Question navigation
    if (elements.previousButton) {
        elements.previousButton.addEventListener("click", goToPreviousQuestion);
    }

    if (elements.nextButton) {
        elements.nextButton.addEventListener("click", goToNextQuestion);
    }

    // Results actions
    if (elements.reviewButton) {
        elements.reviewButton.addEventListener("click", toggleReview);
    }

    if (elements.restartButton) {
        elements.restartButton.addEventListener("click", restartQuiz);
    }

    if (elements.reviewRestartButton) {
        elements.reviewRestartButton.addEventListener("click", restartQuiz);
    }

    /* =====================================
       35. INITIALIZE APPLICATION
    ===================================== */

    const initialize = () => {
        // Prepare initial question order.
        questions = prepareQuestions();

        // Show total question count.
        if (elements.totalQuestions) {
            elements.totalQuestions.textContent = questions.length;
        }

        if (elements.questionTotal) {
            elements.questionTotal.textContent = questions.length;
        }

        if (elements.resultTotal) {
            elements.resultTotal.textContent = questions.length;
        }

        // Build question map.
        buildQuestionMap();

        // Initial progress.
        updateProgress();

        // Ensure the initial interface is correct.
        elements.startPanel.hidden = false;
        elements.quizWorkspace.hidden = true;
        elements.resultsScreen.hidden = true;

        console.info(
            `[TRANSLUCENT] Skill Check ${CONFIG.testId} initialized.`,
            `${questions.length} questions loaded.`,
        );
    };

    initialize();
});
