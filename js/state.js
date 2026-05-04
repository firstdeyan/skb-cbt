const AppState = {
    questions: [],
    currentIndex: 0,
    answers: {}, // { index: 'A' }
    timeRemaining: 0,
    timerInterval: null,
    isReviewMode: false,
    isFeedbackShowing: false,

    initExam: (questions, timeLimitSeconds) => {
        AppState.questions = questions;
        AppState.currentIndex = 0;
        AppState.answers = {};
        AppState.timeRemaining = timeLimitSeconds;
        AppState.isReviewMode = false;
        AppState.isFeedbackShowing = false;
    },

    answerQuestion: (option) => {
        if (AppState.isReviewMode || AppState.isFeedbackShowing) return;
        AppState.answers[AppState.currentIndex] = option;
    },

    getCurrentQuestion: () => {
        return AppState.questions[AppState.currentIndex];
    },

    nextQuestion: () => {
        if (AppState.currentIndex < AppState.questions.length - 1) {
            AppState.currentIndex++;
            return true;
        }
        return false;
    },

    prevQuestion: () => {
        if (AppState.currentIndex > 0) {
            AppState.currentIndex--;
            return true;
        }
        return false;
    },

    goToQuestion: (index) => {
        if (index >= 0 && index < AppState.questions.length) {
            AppState.currentIndex = index;
            return true;
        }
        return false;
    },

    calculateScore: () => {
        let correct = 0;
        let wrong = 0;
        let unanswered = 0;

        AppState.questions.forEach((q, index) => {
            const ans = AppState.answers[index];
            if (!ans) {
                unanswered++;
            } else if (ans === q.correct_answer) {
                correct++;
            } else {
                wrong++;
            }
        });

        const total = AppState.questions.length;
        const score = Math.round((correct / total) * 100);

        return { score, correct, wrong, unanswered, total };
    }
};
