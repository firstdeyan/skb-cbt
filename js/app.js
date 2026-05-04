const App = {
    init: async () => {
        Utils.showScreen('loader');
        UI.init();
        
        // Setup initial UI states if needed
        document.getElementById('timer-display').onclick = () => {
            const timeText = document.getElementById('time-text');
            if (timeText.style.display === 'none') {
                timeText.style.display = 'inline';
            } else {
                timeText.style.display = 'none';
            }
        };

        const dataLoaded = await DataService.loadData();
        if (dataLoaded) {
            setTimeout(() => {
                Utils.showScreen('landing-page');
                App.bindEvents();
            }, 1000); // Give a smooth transition feel
        } else {
            setTimeout(() => {
                UI.showModal("Gagal Memuat", "Gagal memuat data soal. Pastikan Anda menjalankan ini di local server (Live Server).");
            }, 500);
        }
    },

    bindEvents: () => {
        UI.els.btnStart.addEventListener('click', App.startExam);
        UI.els.btnQuit.addEventListener('click', App.confirmQuit);
        UI.els.btnSubmit.addEventListener('click', App.submitExam);
        UI.els.btnReview.addEventListener('click', App.startReview);
        UI.els.btnRetry.addEventListener('click', () => Utils.showScreen('landing-page'));
        
        if(UI.els.btnPrev) UI.els.btnPrev.addEventListener('click', () => { AppState.prevQuestion(); AppState.isReviewMode ? UI.renderReviewQuestion() : UI.renderQuestion(); });
        if(UI.els.btnNextQ) UI.els.btnNextQ.addEventListener('click', () => { AppState.nextQuestion(); AppState.isReviewMode ? UI.renderReviewQuestion() : UI.renderQuestion(); });
    },

    startExam: () => {
        const category = document.querySelector('input[name="category"]:checked').value;
        const count = document.getElementById('questionCount').value;
        const timeLimitSetting = parseInt(document.getElementById('timeLimit').value, 10);
        
        const questions = DataService.getQuestions(category, count);
        if (questions.length === 0) {
            UI.showModal("Oops!", "Tidak ada soal untuk kategori ini.");
            return;
        }

        const timeLimit = timeLimitSetting === 0 ? 0 : questions.length * timeLimitSetting;
        
        AppState.initExam(questions, timeLimit);
        UI.els.categoryTitle.innerText = category;
        
        if (timeLimit > 0) {
            App.startTimer();
            UI.els.timeText.parentElement.style.visibility = 'visible';
            UI.els.timeText.style.display = 'inline';
        } else {
            clearInterval(AppState.timerInterval);
            UI.els.timeText.parentElement.style.visibility = 'hidden';
        }

        UI.renderQuestion();
        Utils.showScreen('exam-page');
    },

    startTimer: () => {
        clearInterval(AppState.timerInterval);
        UI.els.timeText.innerText = Utils.formatTime(AppState.timeRemaining);
        
        AppState.timerInterval = setInterval(() => {
            AppState.timeRemaining--;
            UI.els.timeText.innerText = Utils.formatTime(AppState.timeRemaining);
            
            if (AppState.timeRemaining <= 0) {
                clearInterval(AppState.timerInterval);
                UI.showModal("Waktu Habis", "Waktu pengerjaan sudah habis. Jawabanmu akan dikumpulkan secara otomatis.", false, () => {
                    App.processSubmit();
                });
            }
        }, 1000);
    },

    confirmQuit: () => {
        UI.showModal("Akhiri Latihan?", "Apakah kamu yakin ingin mengakhiri latihan? Progresmu saat ini tidak akan disimpan.", true, () => {
            clearInterval(AppState.timerInterval);
            Utils.showScreen('landing-page');
        });
    },

    submitExam: () => {
        if (!AppState.isReviewMode) {
            const stats = AppState.calculateScore();
            if (stats.unanswered > 0 && (AppState.timeRemaining > 0 || AppState.timeRemaining === 0 && document.getElementById('timeLimit').value == "0")) {
                UI.showModal("Belum Selesai", `Tunggu, masih ada ${stats.unanswered} soal yang belum dijawab. Yakin ingin kumpulkan sekarang?`, true, () => {
                    App.processSubmit();
                });
            } else {
                UI.showModal("Selesai?", "Apakah kamu yakin ingin mengumpulkan ujian ini sekarang?", true, () => {
                    App.processSubmit();
                });
            }
        }
    },

    processSubmit: () => {
        clearInterval(AppState.timerInterval);
        const stats = AppState.calculateScore();
        UI.renderResult(stats);
        Utils.showScreen('result-page');
    },

    startReview: () => {
        AppState.isReviewMode = true;
        AppState.currentIndex = 0;
        UI.els.timeText.parentElement.classList.add('hidden'); // Hide timer
        UI.renderReviewQuestion();
        Utils.showScreen('exam-page');
    }
};

// Initialize App when DOM is ready
document.addEventListener('DOMContentLoaded', App.init);
