const UI = {
    chartInstance: null,

    init: () => {
        UI.els = {
            btnStart: document.getElementById('btn-start'),
            btnQuit: document.getElementById('btn-quit'),
            btnPrev: document.getElementById('btn-prev'),
            btnNextQ: document.getElementById('btn-next-q'),
            btnSubmit: document.getElementById('btn-submit-exam'),
            btnReview: document.getElementById('btn-review'),
            btnRetry: document.getElementById('btn-retry'),
            
            categoryTitle: document.getElementById('exam-category-title'),
            progressFill: document.getElementById('progress-bar'),
            progressText: document.getElementById('progress-text'),
            timeText: document.getElementById('time-text'),
            
            qTypeBadge: document.getElementById('question-type-badge'),
            qDiffBadge: document.getElementById('question-difficulty-badge'),
            qText: document.getElementById('question-text'),
            optionsContainer: document.getElementById('options-container'),
            
            feedbackContainer: document.getElementById('feedback-container'),
            feedbackIcon: document.getElementById('feedback-icon'),
            feedbackTitle: document.getElementById('feedback-title'),
            feedbackExpl: document.getElementById('feedback-explanation'),
            
            gridContainer: document.getElementById('question-grid'),

            modal: document.getElementById('custom-modal'),
            modalTitle: document.getElementById('modal-title'),
            modalMessage: document.getElementById('modal-message'),
            modalBtnCancel: document.getElementById('modal-btn-cancel'),
            modalBtnConfirm: document.getElementById('modal-btn-confirm')
        };
    },

    showModal: (title, message, isConfirm = false, onConfirm = null) => {
        UI.els.modalTitle.innerText = title;
        UI.els.modalMessage.innerText = message;
        UI.els.modal.classList.remove('hidden');

        if (isConfirm) {
            UI.els.modalBtnCancel.classList.remove('hidden');
            UI.els.modalBtnConfirm.innerText = "Ya, Yakin";
        } else {
            UI.els.modalBtnCancel.classList.add('hidden');
            UI.els.modalBtnConfirm.innerText = "Oke, Mengerti";
        }

        const close = () => UI.els.modal.classList.add('hidden');

        UI.els.modalBtnConfirm.onclick = () => {
            close();
            if (onConfirm) onConfirm();
        };

        UI.els.modalBtnCancel.onclick = close;
    },

    renderQuestion: () => {
        const q = AppState.getCurrentQuestion();
        const index = AppState.currentIndex;
        const total = AppState.questions.length;

        // Header
        UI.els.progressText.innerText = `${index + 1} / ${total}`;
        UI.els.progressFill.style.width = `${((index + 1) / total) * 100}%`;

        // Badges
        UI.els.qTypeBadge.innerHTML = `<i class="fas fa-tag"></i> ${q.type || 'General'}`;
        
        let diffColor = 'var(--text-light)';
        if(q.difficulty === 'Medium') diffColor = '#C4A44D'; // Muted Gold
        if(q.difficulty === 'Hard') diffColor = '#B86F6F'; // Muted Red
        UI.els.qDiffBadge.innerHTML = `<i class="fas fa-layer-group" style="color:${diffColor}"></i> ${q.difficulty || 'Normal'}`;

        // Content
        UI.els.qText.innerHTML = `${index + 1}. ${q.question}`;
        
        // Options
        UI.els.optionsContainer.innerHTML = '';
        UI.els.feedbackContainer.classList.add('hidden');
        AppState.isFeedbackShowing = false;

        const currentAnswer = AppState.answers[index];

        for (const [key, text] of Object.entries(q.options)) {
            const btn = document.createElement('button');
            btn.className = 'neumorphic-btn option-btn';
            btn.innerHTML = `<span class="opt-letter">${key}</span> <span>${text}</span>`;
            
            if (currentAnswer === key) {
                btn.classList.add('selected');
            }

            btn.onclick = () => {
                if (!AppState.isReviewMode) {
                    AppState.answerQuestion(key);
                    UI.renderQuestion(); // Re-render to show selected state immediately
                }
            };
            UI.els.optionsContainer.appendChild(btn);
        }

        if (UI.els.btnPrev) UI.els.btnPrev.style.visibility = index === 0 ? 'hidden' : 'visible';
        if (UI.els.btnNextQ) UI.els.btnNextQ.style.visibility = index === total - 1 ? 'hidden' : 'visible';

        UI.renderGrid();

        const isAllAnswered = Object.keys(AppState.answers).length === total;
        if (isAllAnswered || index === total - 1) {
            UI.els.btnSubmit.classList.remove('hidden');
        } else {
            UI.els.btnSubmit.classList.add('hidden');
        }
    },

    showFeedback: (selectedKey, q) => {
        AppState.isFeedbackShowing = true;
        
        const btns = UI.els.optionsContainer.querySelectorAll('.option-btn');
        btns.forEach(btn => {
            btn.style.pointerEvents = 'none';
            const letter = btn.querySelector('.opt-letter').innerText;
            if (letter === q.correct_answer) {
                btn.classList.add('correct');
            } else if (letter === selectedKey && selectedKey !== q.correct_answer) {
                btn.classList.add('wrong');
            }
        });

        const isCorrect = selectedKey === q.correct_answer;
        UI.els.feedbackContainer.classList.remove('hidden');
        UI.els.feedbackContainer.style.borderLeftColor = isCorrect ? 'var(--correct)' : 'var(--wrong)';
        
        UI.els.feedbackIcon.className = isCorrect ? 'fas fa-check-circle text-green' : 'fas fa-times-circle text-red';
        UI.els.feedbackTitle.innerText = isCorrect ? 'Wah, Jawabanmu Tepat!' : 'Ups, Kurang Tepat!';
        UI.els.feedbackTitle.className = isCorrect ? 'text-green' : 'text-red';
        
        let explanationHTML = `<p>${q.explanation}</p>`;
        if (q.type && q.type.includes('SOP')) {
            explanationHTML += `<div class="badge inner-neumorphic mt-4" style="display:inline-block;"><i class="fas fa-lightbulb" style="color:#C4A44D"></i> Tips SOP Birokrasi!</div>`;
        }
        UI.els.feedbackExpl.innerHTML = explanationHTML;
        
        if (AppState.currentIndex === AppState.questions.length - 1) {
            UI.els.btnNext.innerHTML = 'Selesai <i class="fas fa-flag-checkered"></i>';
            UI.els.btnNext.onclick = App.submitExam;
        } else {
            UI.els.btnNext.innerHTML = 'Lanjut <i class="fas fa-arrow-right"></i>';
            UI.els.btnNext.onclick = () => {
                AppState.nextQuestion();
                UI.renderQuestion();
            };
        }
        
        UI.renderGrid();
    },

    renderGrid: () => {
        UI.els.gridContainer.innerHTML = '';
        AppState.questions.forEach((q, i) => {
            const btn = document.createElement('button');
            btn.className = 'grid-btn';
            btn.innerText = i + 1;
            
            if (i === AppState.currentIndex) {
                btn.classList.add('active');
            }
            
            if (AppState.answers[i]) {
                if (!AppState.isReviewMode) {
                    btn.classList.add('answered');
                } else {
                    const isCorrect = AppState.answers[i] === q.correct_answer;
                    btn.classList.add(isCorrect ? 'answered-correct' : 'answered-wrong');
                }
            }

            btn.onclick = () => {
                if (!AppState.isReviewMode && AppState.isFeedbackShowing) return;
                AppState.goToQuestion(i);
                if (AppState.isReviewMode) {
                    UI.renderReviewQuestion();
                } else {
                    UI.renderQuestion();
                }
            };
            UI.els.gridContainer.appendChild(btn);
        });
    },

    renderReviewQuestion: () => {
        const q = AppState.getCurrentQuestion();
        const index = AppState.currentIndex;
        const total = AppState.questions.length;
        const ans = AppState.answers[index];

        UI.els.progressText.innerText = `${index + 1} / ${total} (Review)`;
        UI.els.qTypeBadge.innerHTML = `<i class="fas fa-tag"></i> ${q.type || 'General'}`;
        UI.els.qDiffBadge.innerHTML = `<i class="fas fa-layer-group"></i> ${q.difficulty || 'Medium'}`;
        UI.els.qText.innerHTML = `${index + 1}. ${q.question}`;
        
        UI.els.optionsContainer.innerHTML = '';
        for (const [key, text] of Object.entries(q.options)) {
            const btn = document.createElement('div');
            btn.className = 'neumorphic-btn option-btn';
            btn.style.cursor = 'default';
            btn.innerHTML = `<span class="opt-letter">${key}</span> <span>${text}</span>`;
            
            if (key === q.correct_answer) {
                btn.classList.add('correct');
            } else if (key === ans && ans !== q.correct_answer) {
                btn.classList.add('wrong');
            }
            UI.els.optionsContainer.appendChild(btn);
        }

        UI.els.feedbackContainer.classList.remove('hidden');
        const isCorrect = ans === q.correct_answer;
        UI.els.feedbackContainer.style.borderLeftColor = isCorrect ? 'var(--correct)' : (ans ? 'var(--wrong)' : 'var(--text-light)');
        
        if (!ans) {
            UI.els.feedbackIcon.className = 'fas fa-minus-circle text-gray';
            UI.els.feedbackTitle.innerText = 'Tidak Dijawab';
            UI.els.feedbackTitle.className = 'text-gray';
        } else {
            UI.els.feedbackIcon.className = isCorrect ? 'fas fa-check-circle text-green' : 'fas fa-times-circle text-red';
            UI.els.feedbackTitle.innerText = isCorrect ? 'Jawabanmu Tepat' : 'Jawabanmu Kurang Tepat';
            UI.els.feedbackTitle.className = isCorrect ? 'text-green' : 'text-red';
        }
        
        let explanationHTML = `<p>${q.explanation}</p>`;
        if (q.type && q.type.includes('SOP')) {
            explanationHTML += `<div class="badge inner-neumorphic mt-4" style="display:inline-block;"><i class="fas fa-lightbulb" style="color:#C4A44D"></i> Tips SOP Birokrasi!</div>`;
        }
        UI.els.feedbackExpl.innerHTML = explanationHTML;
        
        if(UI.els.btnPrev) UI.els.btnPrev.style.visibility = index === 0 ? 'hidden' : 'visible';
        if(UI.els.btnNextQ) UI.els.btnNextQ.style.visibility = index === total - 1 ? 'hidden' : 'visible';
        UI.els.btnSubmit.classList.add('hidden');
        
        if (!document.getElementById('btn-back-result')) {
            const backBtn = document.createElement('button');
            backBtn.id = 'btn-back-result';
            backBtn.className = 'neumorphic-btn primary-btn full-width mt-4';
            backBtn.innerHTML = '<i class="fas fa-chart-pie"></i> Kembali ke Hasil';
            backBtn.onclick = () => Utils.showScreen('result-page');
            UI.els.feedbackContainer.appendChild(backBtn);
        } else {
            document.getElementById('btn-back-result').classList.remove('hidden');
        }

        UI.renderGrid();
    },

    renderResult: (stats) => {
        document.getElementById('final-score').innerText = stats.score;
        document.getElementById('stat-correct').innerText = stats.correct;
        document.getElementById('stat-wrong').innerText = stats.wrong;
        document.getElementById('stat-unanswered').innerText = stats.unanswered;

        let message = "";
        if (stats.score >= 80) message = "Luar biasa! Kamu sangat menguasai materi ini. Pertahankan prestasimu!";
        else if (stats.score >= 60) message = "Kerja bagus! Sedikit lagi latihan pasti bisa lebih sempurna dan presisi.";
        else message = "Nggak apa-apa! Jadikan ini momen untuk belajar lebih dalam lagi. Kamu pasti bisa!";
        
        document.getElementById('result-message').innerText = message;

        const ctx = document.getElementById('scoreChart').getContext('2d');
        if (UI.chartInstance) UI.chartInstance.destroy();
        
        UI.chartInstance = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Benar', 'Salah', 'Dilewati'],
                datasets: [{
                    data: [stats.correct, stats.wrong, stats.unanswered],
                    backgroundColor: ['#A3C9A8', '#E08A8A', '#D3CBC1'],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                cutout: '78%',
                plugins: { legend: { display: false }, tooltip: { enabled: true } },
                animation: { animateScale: true }
            }
        });
    }
};
