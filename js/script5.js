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
            type: 'sequence-dropdown',
            title: 'قم بترقيم الجمل أدناه حسب ترتيب حدوثها في القصة (اختر الرقم المناسب لكل حدث):',
            events: [
                'جعلت الأمطار قطعة الصلصال الصغيرة لينة وطرية',
                'حاول الولد تشكيل وعاء فخاري من قطعة الصلصال',
                'صنعت بنت كوباً من قطعة الصلصال الصغيرة',
                'جفت قطعة الصلصال الصغيرة',
                'كانت قطعة الصلصال الصغيرة توجد داخل الصندوق الخشبي'
            ],
            correctAnswers: {
                'جعلت الأمطار قطعة الصلصال الصغيرة لينة وطرية': '4',
                'حاول الولد تشكيل وعاء فخاري من قطعة الصلصال': '2',
                'صنعت بنت كوباً من قطعة الصلصال الصغيرة': '5',
                'جفت قطعة الصلصال الصغيرة': '3',
                'كانت قطعة الصلصال الصغيرة توجد داخل الصندوق الخشبي': '1'
            },
            points: 15
        },
        {
            id: 2,
            type: 'open-question',
            title: 'لماذا ظلت قطعة الصلصال داخل الصندوق كل هذه الفترة الطويلة؟',
            points: 10,
            minWords: 5,
            modelAnswer: 'لأنها كانت في قاع الصندوق ولم يصل إليها أحد.',
            keywords: ['صندوق', 'قاع']
        },
        {
            id: 3,
            type: 'open-question',
            title: 'ما الذي كانت ترجوه قطعة الصلصال الصغيرة في بداية القصة؟',
            points: 8,
            minWords: 5,
            modelAnswer: 'كانت ترجو أن يتم استخدامها وتشكيلها لشيء مفيد.',
            keywords: ['استخدام', 'تشكيل']
        },
        {
            id: 4,
            type: 'dropdown',
            title: 'لماذا تم أخذ الصلصال في نهاية الأمر من الصندوق؟',
            options: ['اختر الإجابة', 'تم استخدام جميع قطع الصلصال الأخرى', 'كانت توجد فوق قطع الصلصال الأخرى', 'اختار الولد تلك القطعة بالذات لأنّه أحبّها بصفة خاصة', 'طلب المعلم إلى الولد أن يأخذ تلك القطعة'],
            correctAnswer: 'تم استخدام جميع قطع الصلصال الأخرى',
            points: 8
        },
        {
            id: 5,
            type: 'multiple-choice',
            title: 'ما الشيء الذي فعله الولد واتصف بعدم المبالاة والإهمال؟',
            options: ['ترك قطعة الصلصال على العجلة الدوّارة', 'جعل العجلة الدوارة تدور بسرعة كبيرة', 'وضع قطعة الصلصال بالقرب من النافذة', 'قام بعجن قطعة الصلصال وتكويرها'],
            correctAnswer: 'وضع قطعة الصلصال بالقرب من النافذة',
            points: 8
        },
        {
            id: 6,
            type: 'open-question',
            title: 'ترك الولد قطعة الصلصال في خطر. ما ذلك الخطر؟',
            points: 8,
            minWords: 5,
            modelAnswer: 'الخطر هو أن تجف قطعة الصلصال بسبب الشمس والهواء.',
            keywords: ['جف']
        },
        {
            id: 7,
            type: 'dropdown',
            title: 'ما الذي شعرت به قطعة الصلصال بعد أن غادر الولد الورشة مباشرةً؟',
            options: ['اختر الإجابة', 'شعرت بالرضا', 'شعرت بالخوف', 'شعرت بالغضب', 'شعرت بالفخر'],
            correctAnswer: 'شعرت بالخوف',
            points: 8
        },
        {
            id: 8,
            type: 'open-question',
            title: 'ما الشيء الرائع الذي حدث بعد أن ظلت قطعة الصلصال بالقرب من النافذة لفترة طويلة؟ لماذا كان ذلك رائعاً بالنسبة لقطعة الصلصال؟',
            points: 12,
            minWords: 8,
            modelAnswer: 'الشيء الرائع الذي حدث هو هطول الأمطار وذلك لأنها جعلت قطعة الصلصال رطبة لينة.',
            keywords: ['أمطار', 'رطبة']
        },
        {
            id: 9,
            type: 'multiple-choice',
            title: 'أي كلمات في القصة توضح أنّ البنت الصغيرة كانت تعرف ما تود فعله؟',
            options: ['كانت أصابع البنت تولّد في قطعة الصلصال إحساساً رائعاً', 'رأت البنت الصغيرة قطعة الصلصال', 'وظلت البنت ممسكة بالكوب الجديد برقة ولطف', 'وتحركت أصابعها لتصنع شيئاً محدداً'],
            correctAnswer: 'وتحركت أصابعها لتصنع شيئاً محدداً',
            points: 8
        },
        {
            id: 10,
            type: 'open-question',
            title: 'صف المشاعر المختلفة التي شعرت بها قطعة الصلصال في بداية ونهاية القصة. اشرح لماذا تغيرت هذه المشاعر.',
            points: 15,
            minWords: 10,
            modelAnswer: 'في البداية كانت حزينة ويائسة لأنها مهملة في الصندوق، وفي النهاية أصبحت سعيدة لأن البنت صنعت منها كوباً جميلاً.',
            keywords: ['حزينة', 'سعيدة']
        },
        {
            id: 11,
            type: 'open-question',
            title: 'تعتبر البنت الصغيرة شخص مهم في هذه القصة. اشرح أهميتها بالنسبة لما حدث في القصة.',
            points: 12,
            minWords: 6,
            modelAnswer: 'البنت مهمة لأنها صنعت من قطعة الصلصال كوباً جميلاً وأعطتها هدفاً وسعادة.',
            keywords: [ 'كوب']
        },
        {
            id: 12,
            type: 'dropdown',
            title: 'يُشير مؤلف القصة إلى قطعة الصلصال وكأنها شخص. ما الذي يرجوه منك أن تتخيله؟',
            options: ['اختر الإجابة', 'ما يحدث أثناء هطول المطر', 'ما يُمكن أن تشعر به قطعة الصلصال', 'ما يحدث عند العمل بالصلصال', 'الكيفية التي نشعر بها عند عمل شيء ما'],
            correctAnswer: 'ما يُمكن أن تشعر به قطعة الصلصال',
            points: 10
        },
        {
            id: 13,
            type: 'multiple-choice',
            title: 'ما مغزى هذه القصة؟',
            options: ['يمكن عجن وتشكيل الناس بسهولة مثلما يتم عجن وتشكيل الصلصال', 'يوجد قدر كبير من عدم السعادة في العالم', 'كل شيء يمكن أن يكون أسعد شيء عندما يكون هنالك غرض وهدف محدد', 'صناعة الفخار أفضل طريقة لعمل الخير في العالم'],
            correctAnswer: 'كل شيء يمكن أن يكون أسعد شيء عندما يكون هنالك غرض وهدف محدد',
            points: 12
        }
    ]
};

// متغيرات الاختبار
let currentQuestionIndex = 0;
let answers = {};
let timeLeft = 40 * 60; // 40 دقيقة بالثواني
let timerInterval;
let examStartTime;

// عناصر DOM - سيتم تعريفها داخل DOMContentLoaded
let elements;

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
    localStorage.removeItem('exam5_answers');
    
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
        case 'sequence-dropdown':
            html += '<div class="sequence-dropdown">';
            question.events.forEach((event, index) => {
                html += `
                    <div class="sequence-item">
                        <span class="event-text">${event}</span>
                        <select id="q${question.id}_${index}" onchange="saveSequenceAnswer(${question.id}, ${index}, this.value)">
                            <option value="">اختر الترتيب</option>
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>
                            <option value="5">5</option>
                        </select>
                    </div>
                `;
            });
            html += '</div>';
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
    localStorage.setItem('exam5_answers', JSON.stringify(answers));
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
    localStorage.setItem('exam5_answers', JSON.stringify(answers));
    updateAnsweredCount();
}

// حفظ إجابة ترتيب الأحداث
function saveSequenceAnswer(questionId, eventIndex, value) {
    if (!answers[questionId]) answers[questionId] = {};
    answers[questionId][eventIndex] = value;
    updateQuestionStatus(currentQuestionIndex);
    updateQuestionNavigation();
    localStorage.setItem('exam5_answers', JSON.stringify(answers));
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
            case 'sequence-dropdown':
                Object.entries(savedAnswer).forEach(([eventIndex, value]) => {
                    const selectElement = document.getElementById(`q${question.id}_${eventIndex}`);
                    if (selectElement) selectElement.value = value;
                });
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
            if (question.type === 'sequence-dropdown') {
                // للأسئلة من نوع sequence-dropdown
                const answeredCount = Object.values(answer).filter(v => v && v !== '').length;
                isAnswered = answeredCount === question.events.length;
            } else if (typeof answer === 'object' && answer.choice) {
                // للأسئلة من نوع dropdown-with-explanation
                isAnswered = answer.choice !== 'اختر الإجابة' && answer.explanation && answer.explanation.trim() !== '';
            } else if (typeof answer === 'string') {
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
        
        const question = examData.questions[index];
        const answer = answers[question.id];
        
        // التحقق من الإجابة
        let isAnswered = false;
        if (answer) {
            if (question.type === 'sequence-dropdown') {
                // للأسئلة من نوع sequence-dropdown
                const answeredCount = Object.values(answer).filter(v => v && v !== '').length;
                isAnswered = answeredCount === question.events.length;
            } else if (typeof answer === 'object' && answer.choice) {
                // للأسئلة من نوع dropdown-with-explanation
                isAnswered = answer.choice !== 'اختر الإجابة' && answer.explanation && answer.explanation.trim() !== '';
            } else if (typeof answer === 'string') {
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
        
        // البحث عن السؤال المقابل
        const question = examData.questions.find(q => q.id == key);
        if (!question) return false;
        
        // للأسئلة من نوع sequence-dropdown
        if (question.type === 'sequence-dropdown') {
            const answeredCount = Object.values(answer).filter(v => v && v !== '').length;
            return answeredCount === question.events.length;
        }
        
        // للأسئلة من نوع dropdown-with-explanation
        if (typeof answer === 'object' && answer.choice) {
            return answer.choice !== 'اختر الإجابة' && answer.explanation && answer.explanation.trim() !== '';
        }
        
        // للأسئلة العادية
        if (typeof answer === 'string') {
            return answer.trim() !== '' && answer !== 'اختر الإجابة';
        }
        
        return false;
    }).length;
    
    elements.answeredCount.textContent = answeredQuestions;
}

// تسليم الاختبار
function submitExam() {
    console.log('submitExam called');
    try {
        elements.remainingTime.textContent = elements.timer.textContent;
        updateAnsweredCount();
        showScreen('confirm');
    } catch (error) {
        console.error('Error in submitExam:', error);
    }
}

// تأكيد التسليم
function confirmSubmit() {
    console.log('confirmSubmit called');
    try {
        clearInterval(timerInterval);
        calculateResults();
        showScreen('result');
    } catch (error) {
        console.error('Error in confirmSubmit:', error);
    }
}

// إلغاء التسليم
function cancelSubmit() {
    showScreen('exam');
}

// حساب النتائج
function calculateResults() {
    console.log('calculateResults called');
    console.log('answers:', answers);
    let totalPoints = 0;
    let earnedPoints = 0;
    const breakdown = [];
    
    examData.questions.forEach(question => {
        console.log('Processing question:', question.id, 'type:', question.type);
        totalPoints += question.points;
        const userAnswer = answers[question.id];
        console.log('User answer:', userAnswer);
        let score = 0;
        let status = 'incorrect';
        
        // التحقق من وجود إجابة
        let hasAnswer = false;
        if (userAnswer) {
            if (question.type === 'sequence-dropdown') {
                // للأسئلة من نوع sequence-dropdown
                hasAnswer = typeof userAnswer === 'object' && Object.keys(userAnswer).length > 0;
            } else if (typeof userAnswer === 'object' && userAnswer.choice) {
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
            } else if (question.type === 'sequence-dropdown') {
                // للأسئلة من نوع ترتيب الأحداث
                let correctSequences = 0;
                let totalSequences = question.events.length;
                
                question.events.forEach((event, index) => {
                    const correctAnswer = question.correctAnswers[event];
                    const userSequenceAnswer = userAnswer[index];
                    if (userSequenceAnswer === correctAnswer) {
                        correctSequences++;
                    }
                });
                
                const sequencePercentage = correctSequences / totalSequences;
                if (sequencePercentage === 1) {
                    score = question.points;
                    status = 'correct';
                } else if (sequencePercentage >= 0.6) {
                    score = Math.floor(question.points * 0.7);
                    status = 'partial';
                } else if (sequencePercentage >= 0.4) {
                    score = Math.floor(question.points * 0.5);
                    status = 'partial';
                } else if (sequencePercentage > 0) {
                    score = Math.floor(question.points * 0.3);
                    status = 'partial';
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
    saveResultForAnalytics('exam5', finalScore);
    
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
    localStorage.removeItem('exam5_answers');
    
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
    localStorage.setItem('exam5_studentInfo', JSON.stringify(studentInfo));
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
    // تعريف عناصر DOM
    elements = {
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

    const studentForm = document.getElementById('student-info-form');
    if (studentForm) {
        studentForm.addEventListener('submit', handleStudentInfoSubmit);
    }
    
    // مستمع لزر إغلاق نافذة التحذير
    const closeWarningBtn = document.getElementById('close-warning');
    if (closeWarningBtn) {
        closeWarningBtn.addEventListener('click', closeWarningModal);
    }
    
    if (elements.startExamBtn) elements.startExamBtn.addEventListener('click', startExam);
    if (elements.submitExamBtn) elements.submitExamBtn.addEventListener('click', submitExam);
    if (elements.prevQuestion) elements.prevQuestion.addEventListener('click', previousQuestion);
    if (elements.nextQuestion) elements.nextQuestion.addEventListener('click', nextQuestion);
    if (elements.cancelSubmit) elements.cancelSubmit.addEventListener('click', cancelSubmit);
    if (elements.confirmSubmit) elements.confirmSubmit.addEventListener('click', confirmSubmit);
    if (elements.restartExam) elements.restartExam.addEventListener('click', restartExam);
    if (elements.homePage) elements.homePage.addEventListener('click', goHome);
    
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

console.log('تم تحميل اختبار قطعة الصلصال الصغيرة بنجاح');

// إضافة الدوال للنطاق العام
window.saveDropdownExplanation = saveDropdownExplanation;
window.saveSequenceAnswer = saveSequenceAnswer;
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