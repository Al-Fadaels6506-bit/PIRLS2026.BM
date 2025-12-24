// دالة للحصول على رسالة تحفيزية حسب الدرجة
function getMotivationMessage(score) {
    if (score >= 95) {
        return '🌟 ممتاز جداً! أداء رائع ومتميز! أنت نجم حقيقي! 🌟';
    } else if (score >= 90) {
        return '🎉 رائع! درجة ممتازة! استمر في هذا التفوق! 🎉';
    } else if (score >= 85) {
        return '👏 أحسنت! أداء مميز جداً! أنت على الطريق الصحيح! 👏';
    } else if (score >= 80) {
        return '✨ جيد جداً! عمل رائع! واصل التقدم! ✨';
    } else if (score >= 75) {
        return '💪 جيد! أداء جيد، يمكنك تحسينه أكثر! 💪';
    } else if (score >= 70) {
        return '📚 جيد! لديك أساس قوي، استمر في المذاكرة! 📚';
    } else if (score >= 60) {
        return '🎯 مقبول! بذلت جهداً جيداً، حاول مرة أخرى لتحسين درجتك! 🎯';
    } else if (score >= 50) {
        return '💡 لا بأس! تحتاج لمزيد من المراجعة، لا تستسلم! 💡';
    } else {
        return '🌱 لا تقلق! كل بداية صعبة، راجع المادة وحاول مرة أخرى! 🌱';
    }
}

// بيانات الاختبار
const examData = {
  questions: [
        {
            id: 1,
            type: 'multiple-choice',
            title: 'من الذي يحكي القصة؟',
            options: ['جيرمي', 'الوالد', 'ستانلي', 'توم'],
            correctAnswer: 'توم',
            points: 8
        },
        {
            id: 2,
            type: 'open-question',
            title: 'لماذا اعتقد (توم) في بداية القصة أن (جيرمي) عدوه؟',
            points: 10,
            minWords: 5,
            modelAnswer: 'لأن جيرمي أقام حفلا ولم يدعو توم',
            keywords: ['جيرمي', 'أقام', 'توم']
        },
        {
            id: 3,
            type: 'open-question',
            title: 'اذكر أحد المواد التي اعتقد (توم) أنها ربما تكون واحدة من المواد التي تُصنع منها فطيرة العدو.',
            points: 8,
            minWords: 4,
            modelAnswer: ' ،ديدان الأرض، قطع صخرية.والأشياء مقرفة',
            keywords: ['ديدان', 'أشياء', 'صخرية']
        },
        {
            id: 4,
            type: 'dropdown',
            title: 'لماذا اعتقد (توم) بأن هذا الصيف سيكون أفضل صيف عرفه رغم كل شيء؟',
            options: ['اختر الإجابة', 'لأنه كان يحب اللعب خارج المنزل', 'لأنه كان يشعر بالإثارة من خطة والده', 'لأنه حصل على صديق جديد', 'لأنه رغب في تذوق فطيرة العدو'],
            correctAnswer: 'لأنه كان يشعر بالإثارة من خطة والده',
            points: 8
        },
        {
            id: 5,
            type: 'open-question',
            title: 'كيف كان شعور (توم) عندما شم رائحة فطيرة العدو لأول مرة؟ اشرح لماذا شعر بذلك الشعور.',
            points: 12,
            minWords: 6,
            modelAnswer: 'شعر بالحيرة لأنه كان يعتقد بأن فطيرة العدو يجب أن تصنع من مواد مقرفة، أو لم يفهم مذاق الفطيرة يجب أن يكون سيئاً، أو شعور بالدهشة لأن رائحة الفطيرة كانت طيبة.',
            keywords: ['فطيرة', 'حيرة']
        },
        {
            id: 6,
            type: 'open-question',
            title: 'ما الذي اعتقد (توم) أنه يمكن أن يحدث عندما أكل عدوه فطيرة العدو؟ اكتب شيئًا واحدًا.',
            points: 8,
            minWords: 3,
            modelAnswer: 'سيفقد شعر رأسه، أو ستجعل رائحة أنفاسه ذات رائحة كريهة، أو سيذهب بعيداً، أو سيحدث شيء سيء.',
            keywords: ['يحدث']
        },
        {
            id: 7,
            type: 'open-question',
            title: 'ما الشيئان اللذان طلب والد (توم) من (توم) أن يفعلهما كي تنجح الفطيرة في مهمتها؟',
            points: 12,
            minWords: 6,
            modelAnswer: 'أن يكون لطيفاً مع عدوه ويقضي يوماً كاملاً معه، وأن يدعو جيرمي للعشاء.',
            keywords: ['قضاء', 'لطيفا']
        },
        {
            id: 8,
            type: 'multiple-choice',
            title: 'لماذا ذهب (توم) إلى منزل (جيرمي)؟',
            options: ['ليدعو (جيرمي) للعشاء', 'ليطلب من (جيرمي) أن يترك ستانلي وشأنه', 'ليدعو (جيرمي) للعب معه', 'ليطلب من (جيرمي) أن يكون صديقه'],
            correctAnswer: 'ليدعو (جيرمي) للعب معه',
            points: 8
        },
        {
            id: 9,
            type: 'open-question',
            title: 'ما الذي أدهش (توم) في اليوم الذي قضاه مع (جيرمي)؟',
            points: 10,
            minWords: 5,
            modelAnswer: 'استمتع بالفعل مع توم، جيرمي ليس سيئاً جداً، كان جيرمي لطيفاً، صارا أصدقاء، كان يوماً لطيفاً.',
            keywords: ['لطيف', 'جيرمي', 'أصدقاء']
        },
        {
            id: 10,
            type: 'dropdown',
            title: 'لماذا بدأ (توم) في التفكير أثناء العشاء بأن عليه هو ووالده أن ينسيا كل ما يتعلق بفطيرة العدو؟',
            options: ['اختر الإجابة', 'لم يكن (توم) يرغب في أن يشارك (جيرمي) في الفطيرة', 'لم يكن (توم) يعتقد بأن فطيرة العدو ستنجح في مهمتها', 'بدأ (توم) يحب (جيرمي)', 'كان (توم) يرغب في أن تظل فطيرة العدو سرًا'],
            correctAnswer: 'بدأ (توم) يحب (جيرمي)',
            points: 8
        },
        {
            id: 11,
            type: 'multiple-choice',
            title: 'كيف كان شعور (توم) عندما قدم والده قطعة من فطيرة العدو إلى (جيرمي)؟',
            options: ['مرعوبًا', 'راضيًا', 'مندهشًا', 'مرتبكًا'],
            correctAnswer: 'مرعوبًا',
            points: 8
        },
        {
            id: 12,
            type: 'dropdown',
            title: 'ما الشيء الذي يتعلق بفطيرة العدو واحتفظ به والد (توم) عنه سرًا؟',
            options: ['اختر الإجابة', 'أن الفطيرة كانت فطيرة عادية', 'أن طعمها كان كريهًا', 'أنها كانت طعامه المفضل', 'أنها كانت فطيرة مسمومة'],
            correctAnswer: 'أن الفطيرة كانت فطيرة عادية',
            points: 8
        },
        {
            id: 13,
            type: 'multiple-choice',
            title: 'ما الذي توحي به جملة "وبعد تناول الفطيرة، دعاني (جيرمي) للحضور إلى منزله في صباح اليوم التالي" عن الولدين؟',
            options: ['أنهما لا يزالان عدوين', 'أنهما لا يحبان اللعب في منزل (توم)', 'أنهما يرغبان في أكل المزيد من فطيرة العدو', 'أنهما ربما يكونان صديقين في المستقبل'],
            correctAnswer: 'أنهما ربما يكونان صديقين في المستقبل',
            points: 8
        },
        {
            id: 14,
            type: 'open-question',
            title: 'استخدم ما قرأته في القصة لشرح السبب الحقيقي الذي جعل والد (توم) يصنع فطيرة العدو.',
            points: 15,
            minWords: 5,
            modelAnswer: 'لجعلهما يكونا صديقين وليس عدوين ويلعبان معاً.',
            keywords: ['أصدقاء', 'يلعبان']
        },
        {
            id: 15,
            type: 'open-question',
            title: 'أي نوع من الناس كان والد (توم)؟ اذكر مثالًا لما فعله في القصة يوضح ذلك.',
            points: 12,
            minWords: 6,
            modelAnswer: 'كان ذكياً لأنه ساعد ولده توم لتكوين صداقات مع الآخرين.',
            keywords: ['ذكي', 'ساعد']
        },
        {
            id: 16,
            type: 'open-question',
            title: 'ما الدرس الذي تعلمته من هذه القصة؟',
            points: 15,
            minWords: 6,
            modelAnswer: 'لا تحكم على الناس قبل أن تتعرف عليهم، يمكن تكوين صداقات مع الآخرين إذا أعطيت نفسك فرصة لذلك، عدوك يمكن أن يتحول إلى صديق لك، حاول أن تحب أعدائك فربما يتحولون إلى أصدقاء لك.',
            keywords: ['صديق', 'عدو']
        }
    ]
};


// متغيرات الاختبار
let currentQuestionIndex = 0;
let answers = {};
let timeLeft = 40 * 60; // 40 دقيقة بالثواني
let timerInterval;
let examStartTime;

// عناصر DOM
const elements = {
    startScreen: document.getElementById('start-screen'),
    examScreen: document.getElementById('exam-screen'),
    confirmScreen: document.getElementById('confirm-screen'),
    resultScreen: document.getElementById('result-screen'),
    startExamBtn: document.getElementById('start-exam-btn'),
    submitExamBtn: document.getElementById('submit-exam-btn'),
    timer: document.getElementById('timer'),
    questionNumber: document.getElementById('question-number'),
    questionContent: document.getElementById('question-content'),
    progressBar: document.getElementById('progress-bar'),
    prevQuestion: document.getElementById('prev-question'),
    nextQuestion: document.getElementById('next-question'),
    questionNav: document.getElementById('question-nav'),
    answeredCount: document.getElementById('answered-count'),
    totalQuestions: document.getElementById('total-questions'),
    remainingTime: document.getElementById('remaining-time'),
    cancelSubmit: document.getElementById('cancel-submit'),
    confirmSubmit: document.getElementById('confirm-submit'),
    finalScore: document.getElementById('final-score'),
    answerBreakdown: document.getElementById('answer-breakdown'),
    restartExam: document.getElementById('restart-exam'),
    homePage: document.getElementById('home-page')
};

// إظهار شاشة معينة
function showScreen(screenName) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    switch(screenName) {
        case 'start':
            elements.startScreen.classList.add('active');
            break;
        case 'exam':
            elements.examScreen.classList.add('active');
            break;
        case 'confirm':
            elements.confirmScreen.classList.add('active');
            break;
        case 'result':
            elements.resultScreen.classList.add('active');
            break;
    }
}

// بدء الاختبار
function startExam() {
    // مسح الإجابات القديمة عند بدء اختبار جديد
    answers = {};
    localStorage.removeItem('exam4_answers');
    
    showScreen('exam');
    examStartTime = new Date();
    createQuestionNavigation();
    showQuestion(0);
    startTimer();
    
    // تحديث عدد الأسئلة الإجمالي
    elements.totalQuestions.textContent = examData.questions.length;
}

// إنشاء أزرار التنقل
function createQuestionNavigation() {
    elements.questionNav.innerHTML = '';
    examData.questions.forEach((_, index) => {
        const btn = document.createElement('button');
        btn.className = 'nav-btn';
        btn.textContent = index + 1;
        btn.addEventListener('click', () => showQuestion(index));
        elements.questionNav.appendChild(btn);
    });
}

// عرض السؤال
function showQuestion(index) {
    currentQuestionIndex = index;
    const question = examData.questions[index];

    // تحديث معلومات السؤال
    elements.questionNumber.textContent = `السؤال ${index + 1} من ${examData.questions.length}`;
    updateQuestionStatus(index);

    // إنشاء محتوى السؤال
    elements.questionContent.innerHTML = createQuestionHTML(question);

    // تحديث شريط التقدم
    const progress = ((index + 1) / examData.questions.length) * 100;
    elements.progressBar.style.width = `${progress}%`;

    // تحديث أزرار التنقل
    updateNavigationButtons();
    updateQuestionNavigation();

    // تحميل الإجابة المحفوظة
    loadSavedAnswer(question);
}

// إنشاء HTML للسؤال
function createQuestionHTML(question) {
    let html = `
        <div class="question">
            <div class="question-header">
                <h3>السؤال ${currentQuestionIndex + 1}</h3>
                <span class="question-points">${question.points} نقاط</span>
            </div>
            <div class="question-title">${question.title}</div>
    `;

    switch(question.type) {
        case 'multiple-choice':
            html += createMultipleChoiceHTML(question);
            break;
        case 'dropdown':
            html += createDropdownHTML(question);
            break;
        case 'dropdown-with-explanation':
            html += createDropdownHTML(question);
            html += `
                <div class="open-question" style="margin-top: 20px;">
                    <p style="margin-bottom: 10px; font-weight: bold;">${question.explanationPrompt}</p>
                    <textarea class="answer-textarea" placeholder="اكتب تفسيرك هنا..." 
                              oninput="saveDropdownExplanation(${question.id}, this.value)"></textarea>
                    ${question.minWords ? `<small>الحد الأدنى: ${question.minWords} كلمة</small>` : ''}
                </div>
            `;
            break;
        case 'open-question':
            html += createOpenQuestionHTML(question);
            break;
    }

    html += '</div>';
    return html;
}

// إنشاء HTML للأسئلة متعددة الخيارات
function createMultipleChoiceHTML(question) {
    let html = '<div class="options">';
    question.options.forEach((option, index) => {
        html += `
            <label class="option">
                <input type="radio" name="question-${question.id}" value="${option}" 
                       onchange="saveAnswer(${question.id}, this.value)">
                <span class="option-text">${option}</span>
            </label>
        `;
    });
    html += '</div>';
    return html;
}

// إنشاء HTML للقوائم المنسدلة
function createDropdownHTML(question) {
    let html = '<select class="answer-select" onchange="saveAnswer(' + question.id + ', this.value)">';
    question.options.forEach(option => {
        html += `<option value="${option}">${option}</option>`;
    });
    html += '</select>';
    return html;
}

// إنشاء HTML للأسئلة المفتوحة
function createOpenQuestionHTML(question) {
    return `
        <textarea class="answer-textarea" placeholder="اكتب إجابتك هنا..." 
                  onchange="saveAnswer(${question.id}, this.value)"
                  oninput="updateWordCount(${question.id}, ${question.minWords})"></textarea>
        <div class="word-count" style="display: none;">
            <span id="word-count-${question.id}">0</span> كلمة 
            (الحد الأدنى: ${question.minWords} كلمة)
        </div>
    `;
}

// حفظ الإجابة
function saveAnswer(questionId, answer) {
    answers[questionId] = answer;
    updateQuestionStatus(currentQuestionIndex);
    updateQuestionNavigation();
    localStorage.setItem('exam4_answers', JSON.stringify(answers));
    updateAnsweredCount();
}

// حفظ تفسير القائمة المنسدلة
function saveDropdownExplanation(questionId, explanation) {
    if (!answers[questionId]) answers[questionId] = {};
    if (typeof answers[questionId] === 'string') {
        const choice = answers[questionId];
        answers[questionId] = { choice: choice, explanation: explanation };
    } else {
        answers[questionId].explanation = explanation;
    }
    updateQuestionStatus(currentQuestionIndex);
    updateQuestionNavigation();
    localStorage.setItem('exam4_answers', JSON.stringify(answers));
    updateAnsweredCount();
}

// تحديث عداد الكلمات
function updateWordCount(questionId, minWords) {
    const textarea = document.querySelector(`textarea`);
    const wordCountElement = document.getElementById(`word-count-${questionId}`);
    
    if (textarea && wordCountElement) {
        const words = textarea.value.trim().split(/\s+/).filter(word => word.length > 0);
        const wordCount = words.length;
        
        wordCountElement.textContent = wordCount;
        
        if (wordCount >= minWords) {
            wordCountElement.style.color = '#28a745';
        } else {
            wordCountElement.style.color = '#dc3545';
        }
        
        // حفظ الإجابة
        saveAnswer(questionId, textarea.value);
    }
}

// تحميل الإجابة المحفوظة
function loadSavedAnswer(question) {
    const savedAnswer = answers[question.id];
    if (!savedAnswer) return;

    setTimeout(() => {
        switch(question.type) {
            case 'multiple-choice':
                const radio = document.querySelector(`input[name="question-${question.id}"][value="${savedAnswer}"]`);
                if (radio) radio.checked = true;
                break;
            case 'dropdown':
                const select = document.querySelector('.answer-select');
                if (select) select.value = savedAnswer;
                break;
            case 'open-question':
                const textarea = document.querySelector('.answer-textarea');
                if (textarea) {
                    textarea.value = savedAnswer;
                    updateWordCount(question.id, question.minWords);
                }
                break;
        }
    }, 100);
}

// تحديث حالة السؤال
function updateQuestionStatus(index) {
    const question = examData.questions[index];
    const answer = answers[question.id];
    
    // تحديث حالة السؤال في التنقل
    const navBtn = elements.questionNav.children[index];
    if (navBtn) {
        navBtn.classList.remove('answered', 'current');
        if (index === currentQuestionIndex) {
            navBtn.classList.add('current');
        }
        
        // التحقق من الإجابة
        let isAnswered = false;
        if (answer) {
            if (typeof answer === 'object' && answer.choice) {
                // للأسئلة من نوع dropdown-with-explanation
                isAnswered = answer.choice !== 'اختر الإجابة' && answer.explanation && answer.explanation.trim() !== '';
            } else {
                // للأسئلة العادية
                isAnswered = answer.trim() !== '' && answer !== 'اختر الإجابة';
            }
        }
        
        if (isAnswered) {
            navBtn.classList.add('answered');
        }
    }
}

// تحديث أزرار التنقل في الأسئلة
function updateQuestionNavigation() {
    const navButtons = elements.questionNav.querySelectorAll('.nav-btn');
    navButtons.forEach((btn, index) => {
        btn.classList.remove('active', 'answered');
        
        if (index === currentQuestionIndex) {
            btn.classList.add('active');
        }
        
        const questionId = examData.questions[index].id;
        const answer = answers[questionId];
        
        // التحقق من الإجابة
        let isAnswered = false;
        if (answer) {
            if (typeof answer === 'object' && answer.choice) {
                // للأسئلة من نوع dropdown-with-explanation
                isAnswered = answer.choice !== 'اختر الإجابة' && answer.explanation && answer.explanation.trim() !== '';
            } else {
                // للأسئلة العادية
                isAnswered = answer.trim() !== '' && answer !== 'اختر الإجابة';
            }
        }
        
        if (isAnswered) {
            btn.classList.add('answered');
        }
    });
}

// تحديث أزرار التنقل
function updateNavigationButtons() {
    elements.prevQuestion.disabled = currentQuestionIndex === 0;
    elements.nextQuestion.disabled = currentQuestionIndex === examData.questions.length - 1;
}

// السؤال السابق
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        showQuestion(currentQuestionIndex - 1);
    }
}

// السؤال التالي
function nextQuestion() {
    if (currentQuestionIndex < examData.questions.length - 1) {
        showQuestion(currentQuestionIndex + 1);
    }
}

// بدء المؤقت
function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 300 && timeLeft > 0) { // 5 دقائق
            elements.timer.style.color = '#ff6b6b';
        }
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            submitExam();
        }
    }, 1000);
}

// تحديث عرض المؤقت
function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    elements.timer.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// تحديث عدد الأسئلة المجابة
function updateAnsweredCount() {
    const answeredQuestions = Object.keys(answers).filter(key => {
        const answer = answers[key];
        if (!answer) return false;
        
        // للأسئلة من نوع dropdown-with-explanation
        if (typeof answer === 'object' && answer.choice) {
            return answer.choice !== 'اختر الإجابة' && answer.explanation && answer.explanation.trim() !== '';
        }
        
        // للأسئلة العادية
        return answer.trim() !== '' && answer !== 'اختر الإجابة';
    }).length;
    
    elements.answeredCount.textContent = answeredQuestions;
}

// تسليم الاختبار
function submitExam() {
    elements.remainingTime.textContent = elements.timer.textContent;
    updateAnsweredCount();
    showScreen('confirm');
}

// تأكيد التسليم
function confirmSubmit() {
    clearInterval(timerInterval);
    calculateResults();
    showScreen('result');
}

// إلغاء التسليم
function cancelSubmit() {
    showScreen('exam');
}

// حساب النتائج
function calculateResults() {
    let totalPoints = 0;
    let earnedPoints = 0;
    const breakdown = [];
    
    examData.questions.forEach(question => {
        totalPoints += question.points;
        const userAnswer = answers[question.id];
        let score = 0;
        let status = 'incorrect';
        
        // التحقق من وجود إجابة
        let hasAnswer = false;
        if (userAnswer) {
            if (typeof userAnswer === 'object' && userAnswer.choice) {
                hasAnswer = userAnswer.choice !== 'اختر الإجابة';
            } else if (typeof userAnswer === 'string') {
                hasAnswer = userAnswer.trim() !== '' && userAnswer !== 'اختر الإجابة';
            }
        }
        
        if (hasAnswer) {
            if (question.type === 'multiple-choice' || question.type === 'dropdown') {
                if (userAnswer === question.correctAnswer) {
                    score = question.points;
                    status = 'correct';
                }
            } else if (question.type === 'dropdown-with-explanation') {
                const choice = typeof userAnswer === 'object' ? userAnswer.choice : userAnswer;
                const explanation = typeof userAnswer === 'object' ? userAnswer.explanation : '';
                
                // نقاط الاختيار - 40% من الدرجة
                if (question.acceptAllChoices || choice !== 'اختر الإجابة') {
                    score += Math.floor(question.points * 0.4);
                }
                
                // نقاط التفسير - 60% من الدرجة
                if (explanation && explanation.trim()) {
                    const words = explanation.trim().split(/\s+/).filter(word => word.length > 0);
                    
                    if (words.length >= question.minWords) {
                        // استخدام choiceKeywords إذا كانت موجودة
                        let keywordsToCheck = [];
                        if (question.choiceKeywords && choice && question.choiceKeywords[choice]) {
                            keywordsToCheck = question.choiceKeywords[choice];
                        } else if (question.keywords) {
                            keywordsToCheck = question.keywords;
                        }
                        
                        if (keywordsToCheck.length > 0) {
                            let matchedKeywords = 0;
                            keywordsToCheck.forEach(keyword => {
                                if (explanation.includes(keyword)) {
                                    matchedKeywords++;
                                }
                            });
                            
                            const keywordPercentage = matchedKeywords / keywordsToCheck.length;
                            
                            if (keywordPercentage >= 0.66) {
                                score += Math.floor(question.points * 0.6);
                                status = 'correct';
                            } else if (keywordPercentage >= 0.33) {
                                score += Math.floor(question.points * 0.4);
                                status = 'partial';
                            } else {
                                score += Math.floor(question.points * 0.2);
                                status = 'partial';
                            }
                        } else {
                            score += Math.floor(question.points * 0.6);
                            status = 'correct';
                        }
                    }
                }
            } else if (question.type === 'open-question') {
                // للأسئلة المفتوحة، نعطي نقاط بناءً على الكلمات المفتاحية
                const words = userAnswer.trim().split(/\s+/).filter(word => word.length > 0);
                
                if (words.length >= question.minWords) {
                    // التحقق من الكلمات المفتاحية
                    if (question.keywords && question.keywords.length > 0) {
                        let matchedKeywords = 0;
                        question.keywords.forEach(keyword => {
                            if (userAnswer.includes(keyword)) {
                                matchedKeywords++;
                            }
                        });
                        
                        const keywordPercentage = matchedKeywords / question.keywords.length;
                        
                        if (keywordPercentage === 1) {
                            score = question.points;
                            status = 'correct';
                        } else if (keywordPercentage >= 0.5) {
                            score = Math.floor(question.points * 0.7);
                            status = 'partial';
                        } else {
                            score = Math.floor(question.points * 0.4);
                            status = 'partial';
                        }
                    } else {
                        // إذا لم تكن هناك كلمات مفتاحية، أعط درجة جزئية
                        score = Math.round(question.points * 0.8);
                        status = 'partial';
                    }
                } else if (words.length >= question.minWords / 2) {
                    score = Math.round(question.points * 0.3);
                    status = 'partial';
                }
            }
        }
        
        earnedPoints += score;
        breakdown.push({
            question: `السؤال ${question.id}`,
            score: score,
            maxScore: question.points,
            status: status
        });
    });
    
    const finalScore = Math.round((earnedPoints / totalPoints) * 100);
    elements.finalScore.textContent = finalScore;
    
    // حفظ النتيجة لتحليل البيانات
    saveResultForAnalytics('exam4', finalScore);
    
    // عرض معلومات الطالب
    displayStudentInfo();
    
    // عرض رسالة تحفيزية
    const motivationMsg = getMotivationMessage(finalScore);
    document.getElementById('motivation-message').textContent = motivationMsg;
    
    // عرض تفاصيل الإجابات
    displayAnswerBreakdown(breakdown);
}

// عرض تفاصيل الإجابات
function displayAnswerBreakdown(breakdown) {
    elements.answerBreakdown.innerHTML = breakdown.map(item => `
        <div class="answer-item">
            <span>${item.question}</span>
            <span>${item.score}/${item.maxScore}</span>
            <span class="answer-status ${item.status}">
                ${item.status === 'correct' ? 'صحيح' :
                  item.status === 'partial' ? 'جزئي' : 'خطأ'}
            </span>
        </div>
    `).join('');
}

// إعادة الاختبار
function restartExam() {
    // إيقاف المؤقت إذا كان يعمل
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    // إعادة تعيين جميع المتغيرات
    currentQuestionIndex = 0;
    answers = {};
    timeLeft = 40 * 60;
    
    // مسح الإجابات المحفوظة
    localStorage.removeItem('exam4_answers');
    
    // إعادة تعيين لون المؤقت
    elements.timer.style.color = '#333';
    
    // العودة لشاشة البداية
    showScreen('start');
}

// العودة للصفحة الرئيسية
function goHome() {
    window.location.href = '../platform.html';
}



// قائمة أسماء المدارس
const schoolNames = {
    '6313': 'الجرداء للتعليم الأساسي الصفوف (1-10)',
    '6116': 'نور المعرفة للتعليم الأساسي الصفوف (1-4)',
    '6506': 'الفضائل للتعليم الأساسي الصفوف (1-4)',
    '6603': 'بشائر الخير للتعليم الأساسي الصفوف (1-4)',
    '6318': 'لزق للتعليم الأساسي الصفوف (1-9)',
    '6214': 'الحوية للتعليم الأساسي الصفوف (1-5)',
    '6215': 'روافد الفكر للتعليم الأساسي الصفوف (4) مسائي',
    '6328': 'الأفلاج للتعليم الأساسي الصفوف (1-12)',
    '6329': 'الانشراح للتعليم الأساسي الصفوف (1-4)',
    '6334': 'المعالي للتعليم الأساسي الصفوف (1-4)',
    '6351': 'منارة العلوم للتعليم الأساسي الصفوف (1-4) مسائي',
    '6350': 'شموع الغد للتعليم الأساسي الصفوف (4) مسائي',
    '6406': 'القابل للتعليم الأساسي الصفوف (1-4)',
    '6411': 'مناهل الحكمة للتعليم الأساسي الصفوف (3-4) مسائي'
};

// متغيرات معلومات الطالب
let studentInfo = {
    schoolCode: '',
    studentName: ''
};

// دالة للتحقق من صحة اسم الطالب
function validateStudentName(name) {
    // إزالة المسافات الزائدة وتقسيم الاسم إلى أجزاء
    const nameParts = name.trim().split(/\s+/);
    
    // يجب أن يحتوي على 3 أجزاء على الأقل (الاسم + اسم الأب + القبيلة)
    if (nameParts.length < 3) {
        return {
            isValid: false,
            message: 'يجب كتابة الاسم الثلاثي كاملاً (الاسم + اسم الأب + القبيلة)'
        };
    }
    
    // التحقق من أن كل جزء يحتوي على أحرف عربية فقط
    const arabicPattern = /^[\u0600-\u06FF\s]+$/;
    for (let part of nameParts) {
        if (!arabicPattern.test(part) || part.length < 2) {
            return {
                isValid: false,
                message: 'يجب أن يحتوي الاسم على أحرف عربية فقط وكل جزء لا يقل عن حرفين'
            };
        }
    }
    
    return {
        isValid: true,
        message: ''
    };
}

// دالة لإظهار نافذة التحذير
function showWarningModal(message) {
    document.getElementById('warning-message').textContent = message;
    document.getElementById('warning-modal').style.display = 'flex';
}

// دالة لإغلاق نافذة التحذير
function closeWarningModal() {
    document.getElementById('warning-modal').style.display = 'none';
}

// معالجة نموذج تسجيل الدخول
function handleStudentInfoSubmit(e) {
    e.preventDefault();
    const schoolCode = document.getElementById('school-code').value.trim();
    const studentName = document.getElementById('student-name').value.trim();
    
    // التحقق من اختيار المدرسة
    if (!schoolCode) {
        showWarningModal('يرجى اختيار اسم المدرسة');
        return;
    }
    
    // التحقق من صحة اسم الطالب
    const nameValidation = validateStudentName(studentName);
    if (!nameValidation.isValid) {
        showWarningModal(nameValidation.message);
        return;
    }
    
    // إذا كانت البيانات صحيحة، متابعة العملية
    studentInfo.schoolCode = schoolCode;
    studentInfo.studentName = studentName;
    localStorage.setItem('exam4_studentInfo', JSON.stringify(studentInfo));
    document.getElementById('login-screen').classList.remove('active');
    document.getElementById('start-screen').classList.add('active');
}

// عرض معلومات الطالب
function displayStudentInfo() {
    const infoDisplay = document.getElementById('student-info-display');
    if (infoDisplay && studentInfo.schoolCode && studentInfo.studentName) {
        const schoolName = schoolNames[studentInfo.schoolCode] || 'مدرسة غير معروفة';
        infoDisplay.innerHTML = `
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 15px; box-shadow: 0 8px 16px rgba(0,0,0,0.2); margin-bottom: 25px;">
                <h3 style="color: white; margin: 0 0 15px 0; font-size: 22px; text-align: center;">📋 معلومات الطالب</h3>
                <div style="background: rgba(255,255,255,0.95); padding: 15px; border-radius: 10px; display: flex; justify-content: space-around; flex-wrap: wrap;">
                    <div style="text-align: center; min-width: 200px; margin: 10px;">
                        <div style="font-size: 16px; color: #666; margin-bottom: 5px;">🏫 المدرسة</div>
                        <div style="font-size: 20px; font-weight: bold; color: #667eea;">${studentInfo.schoolCode}</div>
                        <div style="font-size: 16px; color: #888; margin-top: 5px;">${schoolName}</div>
                    </div>
                    <div style="text-align: center; min-width: 200px; margin: 10px;">
                        <div style="font-size: 16px; color: #666; margin-bottom: 5px;">👤 الطالب</div>
                        <div style="font-size: 20px; font-weight: bold; color: #764ba2;">${studentInfo.studentName}</div>
                    </div>
                </div>
            </div>
        `;
    }
}

// دالة لتنسيق الإجابة الصحيحة حسب نوع السؤال
function formatCorrectAnswer(question) {
    let answerHTML = '<div style="background: #e8f5e9; padding: 15px; border-radius: 8px; margin-top: 10px;">';
    answerHTML += '<strong style="color: #2e7d32;">✓ الإجابة الصحيحة:</strong><br>';
    
    switch(question.type) {
        case 'multiple-choice':
        case 'dropdown':
            answerHTML += `<span style="color: #1976d2; font-size: 16px;">${question.correctAnswer}</span>`;
            break;
            
        case 'open-question':
            answerHTML += `<span style="color: #1976d2; font-size: 16px;">${question.modelAnswer || 'لا توجد إجابة نموذجية'}</span>`;
            break;
            
        case 'sequence-dropdown':
            answerHTML += '<div style="margin-top: 10px;">';
            if (question.correctAnswers) {
                Object.entries(question.correctAnswers).forEach(([event, order]) => {
                    answerHTML += `<div style="margin: 5px 0; padding: 8px; background: white; border-radius: 5px;">`;
                    answerHTML += `<strong>${order}.</strong> ${event}`;
                    answerHTML += `</div>`;
                });
            }
            answerHTML += '</div>';
            break;
            
        case 'dropdown-with-explanation':
            answerHTML += `<span style="color: #1976d2; font-size: 16px;">${question.correctAnswer || question.modelAnswer || 'لا توجد إجابة نموذجية'}</span>`;
            break;
            
        default:
            answerHTML += '<span style="color: #666;">نوع سؤال غير مدعوم</span>';
    }
    
    answerHTML += '</div>';
    return answerHTML;
}

// دالة لإنشاء محتوى نموذج الإجابات
function generateAnswerKeyContent() {
    let content = '';
    
    examData.questions.forEach((question, index) => {
        content += `
            <div style="background: #f8f9fa; padding: 20px; border-radius: 10px; margin-bottom: 20px; border-right: 5px solid #667eea;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                    <h3 style="color: #667eea; margin: 0;">السؤال ${index + 1}</h3>
                    <span style="background: #667eea; color: white; padding: 5px 15px; border-radius: 20px; font-size: 14px;">
                        ${question.points} نقاط
                    </span>
                </div>
                <p style="font-size: 16px; color: #333; margin: 15px 0; line-height: 1.6;">
                    ${question.title}
                </p>
                ${formatCorrectAnswer(question)}
            </div>
        `;
    });
    
    return content;
}

// دالة لفتح نافذة نموذج الإجابات
function showAnswerKey() {
    const modal = document.getElementById('answers-modal');
    const content = document.getElementById('answers-content');
    
    if (modal && content) {
        content.innerHTML = generateAnswerKeyContent();
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// دالة لإغلاق نافذة نموذج الإجابات
function closeAnswerKey() {
    const modal = document.getElementById('answers-modal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// مستمعي الأحداث
document.addEventListener('DOMContentLoaded', function() {
    const studentForm = document.getElementById('student-info-form');
    if (studentForm) {
        studentForm.addEventListener('submit', handleStudentInfoSubmit);
    }
    
    // مستمع لزر إغلاق نافذة التحذير
    const closeWarningBtn = document.getElementById('close-warning');
    if (closeWarningBtn) {
        closeWarningBtn.addEventListener('click', closeWarningModal);
    }
    
    elements.startExamBtn.addEventListener('click', startExam);
    elements.submitExamBtn.addEventListener('click', submitExam);
    elements.prevQuestion.addEventListener('click', previousQuestion);
    elements.nextQuestion.addEventListener('click', nextQuestion);
    elements.cancelSubmit.addEventListener('click', cancelSubmit);
    elements.confirmSubmit.addEventListener('click', confirmSubmit);
    elements.restartExam.addEventListener('click', restartExam);
    elements.homePage.addEventListener('click', goHome);
    
    // معالجات أحداث نموذج الإجابات
    const showAnswersBtn = document.getElementById('show-answers');
    const closeAnswersBtn = document.getElementById('close-answers');
    const answersModal = document.getElementById('answers-modal');
    
    if (showAnswersBtn) {
        showAnswersBtn.addEventListener('click', showAnswerKey);
    }
    
    if (closeAnswersBtn) {
        closeAnswersBtn.addEventListener('click', closeAnswerKey);
    }
    
    if (answersModal) {
        answersModal.addEventListener('click', function(e) {
            if (e.target === answersModal) {
                closeAnswerKey();
            }
        });
    }
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAnswerKey();
        }
    });
});

console.log('تم تحميل اختبار اكتشف متعة السير على الأقدام بنجاح');

// إضافة الدالة للنطاق العام
window.saveDropdownExplanation = saveDropdownExplanation;

// دالة لحفظ النتيجة لتحليل البيانات
async function saveResultForAnalytics(examId, score) {
    try {
        // حفظ معلومات الطالب والنتيجة مع الطابع الزمني
        if (studentInfo.schoolCode && studentInfo.studentName) {
            const examData = {
                examId: examId,
                schoolCode: studentInfo.schoolCode,
                studentName: studentInfo.studentName,
                score: score
            };
            
            // استخدام StorageManager الجديد
            if (window.storageManager) {
                await window.storageManager.saveExamResult(examData);
                console.log(`تم حفظ نتيجة ${studentInfo.studentName} في ${examId}: ${score}% باستخدام StorageManager`);
            } else {
                // الرجوع للطريقة القديمة إذا لم يكن StorageManager متاحاً
                saveResultForAnalyticsLegacy(examId, score);
            }
        }
    } catch (error) {
        console.error('خطأ في حفظ النتيجة للتحليل:', error);
        // الرجوع للطريقة القديمة عند الخطأ
        saveResultForAnalyticsLegacy(examId, score);
    }
}

// الطريقة القديمة للتوافق
function saveResultForAnalyticsLegacy(examId, score) {
    try {
        if (studentInfo.schoolCode && studentInfo.studentName) {
            const timestamp = new Date().toISOString();
            
            // إنشاء مفتاح فريد لكل نتيجة باستخدام الطابع الزمني
            const uniqueKey = `${examId}_result_${timestamp.replace(/[:.]/g, '_')}`;
            
            const resultData = {
                schoolCode: studentInfo.schoolCode,
                studentName: studentInfo.studentName,
                score: score,
                timestamp: timestamp,
                examId: examId
            };
            
            // حفظ النتيجة بمفتاح فريد
            localStorage.setItem(uniqueKey, JSON.stringify(resultData));
            
            // حفظ بالطريقة القديمة أيضاً للتوافق
            localStorage.setItem(`${examId}_studentInfo`, JSON.stringify(studentInfo));
            localStorage.setItem(`${examId}_finalScore`, score.toString());
            localStorage.setItem(`${examId}_timestamp`, timestamp);
            
            console.log(`تم حفظ نتيجة ${studentInfo.studentName} في ${examId}: ${score}% - ${timestamp}`);
        }
    } catch (e) {
        console.log('خطأ في حفظ النتيجة للتحليل:', e);
    }
}