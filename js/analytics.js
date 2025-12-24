// بيانات المدارس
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

// أسماء الاختبارات
const examNames = {
    'exam1': 'ليلة لا تصدق',
    'exam2': 'حلق أيها النسر حلق',
    'exam3': 'سر السن العملاقة',
    'exam4': 'فطيرة العدو',
    'exam5': 'قطعة الصلصال الصغيرة',
    'exam6': 'البحث عن الغذاء',
    'exam7': 'الدرفيل المنقذ',
    'exam8': 'اكتشف متعة السير على الأقدام',
    'exam9': 'أرض الجليد القارة القطبية'
};

// متغير للفترة الزمنية المحددة
let selectedTimePeriod = 'all';

// متغيرات نظام تسجيل الدخول
let currentSchoolCode = null;
let isAdmin = false;
let selectedSchoolForReport = null; // المدرسة المختارة للتقرير (للمدير)

// دالة للتحقق من الفترة الزمنية
function isWithinTimePeriod(timestamp, period) {
    if (period === 'all') return true;
    
    const now = new Date();
    const date = new Date(timestamp);
    
    switch (period) {
        case 'today':
            return date.toDateString() === now.toDateString();
        
        case 'week':
            const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
            return date >= weekAgo;
        
        case 'month':
            const monthAgo = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
            return date >= monthAgo;
        
        default:
            return true;
    }
}

// دالة لتحديث الفترة الزمنية
function updateTimePeriod() {
    selectedTimePeriod = document.getElementById('timePeriod').value;
    console.log('تم تحديد الفترة الزمنية:', selectedTimePeriod);
    
    // إعادة إنشاء التقرير إذا كان معروضاً
    const reportsContainer = document.getElementById('reportsContainer');
    if (reportsContainer.style.display !== 'none') {
        generateReport();
    }
}

// دالة لجلب البيانات من النظام المزدوج (Firebase + localStorage)
async function getExamResults() {
    try {
        // استخدام StorageManager الجديد
        if (window.storageManager) {
            const filters = {
                schoolCode: isAdmin ? selectedSchoolForReport : currentSchoolCode,
                timePeriod: selectedTimePeriod
            };
            
            const results = await window.storageManager.getData(filters);
            console.log('تم جلب البيانات من StorageManager:', results);
            return results;
        } else {
            // الرجوع للطريقة القديمة إذا لم يكن StorageManager متاحاً
            return getExamResultsLegacy();
        }
    } catch (error) {
        console.error('خطأ في جلب البيانات:', error);
        // الرجوع للطريقة القديمة عند الخطأ
        return getExamResultsLegacy();
    }
}

// الطريقة القديمة للتوافق
function getExamResultsLegacy() {
    // محاولة جلب البيانات الحقيقية من localStorage
    const realData = localStorage.getItem('allExamResults');
    
    if (realData) {
        try {
            return JSON.parse(realData);
        } catch (e) {
            console.log('خطأ في قراءة البيانات المحفوظة');
        }
    }
    
    // إرجاع كائن فارغ إذا لم توجد بيانات حقيقية
    return {};
}

// دالة لحفظ نتيجة اختبار جديدة
function saveExamResult(schoolCode, studentName, examId, score) {
    let allResults = getExamResults();
    
    // إنشاء مدرسة جديدة إذا لم تكن موجودة
    if (!allResults[schoolCode]) {
        allResults[schoolCode] = { students: [] };
    }
    
    // البحث عن الطالب أو إنشاء طالب جديد
    let student = allResults[schoolCode].students.find(s => s.name === studentName);
    if (!student) {
        student = { name: studentName };
        allResults[schoolCode].students.push(student);
    }
    
    // حفظ الدرجة مع الطابع الزمني
    const timestamp = new Date().toISOString();
    student[examId] = {
        score: score,
        timestamp: timestamp,
        date: new Date().toLocaleDateString('ar-SA')
    };
    
    // حفظ البيانات في localStorage
    localStorage.setItem('allExamResults', JSON.stringify(allResults));
    
    console.log(`تم حفظ نتيجة ${studentName} في ${examId}: ${score}% - ${timestamp}`);
}

// متغير للبيانات (سيتم تحديثه من getExamResults)
let examResults = getExamResults();

// تهيئة الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // عدم التحقق من حالة تسجيل الدخول - دائماً ابدأ من صفحة تسجيل الدخول
    // checkLoginStatus();
    
    // تحديث البيانات من النتائج المحفوظة
    // refreshExamData();
    
    // تحديث مؤشر حالة النظام
    updateSystemStatus();
    
    // إضافة مستمع للضغط على Enter في حقل كلمة المرور
    const passwordInput = document.getElementById('loginPassword');
    if (passwordInput) {
        passwordInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                loginSchool();
            }
        });
    }
    
    // إخفاء spinner
    setTimeout(() => {
        document.getElementById('spinner').classList.remove('show');
    }, 1000);
});

// تحديث مؤشر حالة النظام
function updateSystemStatus() {
    const connectionStatus = document.getElementById('connection-status');
    const dataSource = document.getElementById('data-source');
    
    if (!connectionStatus || !dataSource) return;
    
    // التحقق من حالة الاتصال
    const isOnline = navigator.onLine;
    
    if (isOnline) {
        connectionStatus.className = 'badge bg-success fs-6';
        connectionStatus.innerHTML = '<i class="fas fa-wifi"></i> متصل';
    } else {
        connectionStatus.className = 'badge bg-danger fs-6';
        connectionStatus.innerHTML = '<i class="fas fa-wifi"></i> غير متصل';
    }
    
    // التحقق من حالة StorageManager
    if (window.storageManager) {
        const status = window.storageManager.getStatus();
        
        if (status.isFirebaseReady && status.isOnline) {
            dataSource.className = 'badge bg-success fs-6';
            dataSource.innerHTML = '<i class="fas fa-cloud"></i> نظام مركزي';
        } else if (status.pendingSync > 0) {
            dataSource.className = 'badge bg-warning fs-6';
            dataSource.innerHTML = `<i class="fas fa-sync-alt"></i> محلي (${status.pendingSync} معلق)`;
        } else {
            dataSource.className = 'badge bg-secondary fs-6';
            dataSource.innerHTML = '<i class="fas fa-hdd"></i> نظام محلي';
        }
    } else {
        dataSource.className = 'badge bg-secondary fs-6';
        dataSource.innerHTML = '<i class="fas fa-hdd"></i> نظام محلي';
    }
    
    // تحديث المؤشر كل 30 ثانية
    setTimeout(updateSystemStatus, 30000);
}

// ملء قائمة المدارس


// تغيير نوع التحليل
function changeAnalysisType() {
    const analysisType = document.getElementById('analysisType').value;
    const generateBtn = document.getElementById('generateReport');
    const schoolSelectorContainer = document.getElementById('schoolSelectorContainer');
    const schoolSelector = document.getElementById('schoolSelector');
    
    if (analysisType === 'school') {
        // إذا كان مدير النظام، إظهار قائمة اختيار المدرسة
        if (isAdmin) {
            schoolSelectorContainer.style.display = 'block';
            // تعطيل زر إنشاء التقرير حتى يتم اختيار مدرسة
            generateBtn.disabled = true;
        } else {
            // المدارس العادية تستخدم رمزها المسجل
            schoolSelectorContainer.style.display = 'none';
            selectedSchoolForReport = currentSchoolCode;
            generateBtn.disabled = false;
        }
    } else if (analysisType === 'governorate') {
        schoolSelectorContainer.style.display = 'none';
        schoolSelector.value = '';
        selectedSchoolForReport = null;
        
        if (isAdmin) {
            generateBtn.disabled = false;
        } else {
            showErrorModal('تحليل المحافظة متاح فقط لمدير النظام');
            document.getElementById('analysisType').value = '';
            generateBtn.disabled = true;
            return;
        }
    } else {
        schoolSelectorContainer.style.display = 'none';
        schoolSelector.value = '';
        selectedSchoolForReport = null;
        generateBtn.disabled = true;
    }
    
    // إخفاء التقارير
    document.getElementById('reportsContainer').style.display = 'none';
}

// دالة لتحديث المدرسة المختارة (للمدير)
function updateSelectedSchool() {
    const schoolCode = document.getElementById('schoolSelector').value;
    const generateBtn = document.getElementById('generateReport');
    
    if (schoolCode) {
        selectedSchoolForReport = schoolCode;
        generateBtn.disabled = false;
    } else {
        selectedSchoolForReport = null;
        generateBtn.disabled = true;
    }
}



// إنشاء التقرير
async function generateReport() {
    const analysisType = document.getElementById('analysisType').value;
    
    if (analysisType === 'school') {
        await generateSchoolReport();
    } else if (analysisType === 'governorate') {
        await generateGovernorateReport();
    }
    
    document.getElementById('reportsContainer').style.display = 'block';
}

// إنشاء تقرير المدرسة
async function generateSchoolReport() {
    // استخدام المدرسة المختارة للتقرير (للمدير) أو المدرسة المسجلة (للمدارس العادية)
    const schoolCode = isAdmin ? selectedSchoolForReport : currentSchoolCode;
    
    if (!schoolCode) {
        showErrorModal('يرجى اختيار مدرسة لعرض التقرير');
        return;
    }
    
    if (schoolCode === 'admin') {
        showErrorModal('يرجى اختيار مدرسة محددة لعرض تقرير المدرسة');
        return;
    }
    
    // إظهار مؤشر التحميل
    showLoadingIndicator('جاري تحميل بيانات المدرسة...');
    
    try {
        // تحديث البيانات من النظام المزدوج
        examResults = await getExamResults();
        const schoolData = examResults[schoolCode];
        
        // إخفاء تقرير المحافظة وإظهار تقرير المدرسة
        document.getElementById('governorateReport').style.display = 'none';
        document.getElementById('schoolReport').style.display = 'block';
        
        if (!schoolData) {
            document.getElementById('schoolInfo').innerHTML = `
                <div class="alert alert-warning">
                    <i class="fas fa-exclamation-triangle me-2"></i>
                    لا توجد بيانات متاحة لهذه المدرسة حالياً
                </div>
            `;
            return;
        }
        
        // معلومات المدرسة
        const timePeriodText = {
            'all': 'جميع الفترات',
            'today': 'اليوم',
            'week': 'هذا الأسبوع',
            'month': 'هذا الشهر'
        };
        
        // إضافة مؤشر مصدر البيانات
        const dataSource = getDataSourceIndicator();
        
        document.getElementById('schoolInfo').innerHTML = `
            <div class="row">
                <div class="col-md-4">
                    <h4 class="text-primary">${schoolNames[schoolCode]}</h4>
                    <p class="text-muted mb-0">رمز المدرسة: ${schoolCode}</p>
                </div>
                <div class="col-md-3 text-center">
                    <span class="badge bg-info fs-6">الفترة: ${timePeriodText[selectedTimePeriod]}</span>
                </div>
                <div class="col-md-3 text-center">
                    <span class="badge bg-primary fs-6">إجمالي الطلاب: ${schoolData.students.length}</span>
                </div>
                <div class="col-md-2 text-end">
                    ${dataSource}
                </div>
            </div>
        `;
        
        // إحصائيات المدرسة
        generateSchoolStats(schoolData);
        
        // نتائج الاختبارات
        generateExamResults(schoolData);
        
        // قائمة الطلاب
        generateStudentsList(schoolData);
        
    } catch (error) {
        console.error('خطأ في إنشاء تقرير المدرسة:', error);
        showErrorModal('حدث خطأ في تحميل بيانات المدرسة');
    } finally {
        hideLoadingIndicator();
    }
}

// إنشاء إحصائيات المدرسة
function generateSchoolStats(schoolData) {
    const students = schoolData.students;
    const exams = ['exam1', 'exam2', 'exam3', 'exam4', 'exam5', 'exam6', 'exam7', 'exam8', 'exam9'];
    
    let statsHTML = '';
    
    // عرض إحصائيات للاختبارات التي تحتوي على بيانات فقط
    const availableExams = exams.filter(exam => {
        return students.some(s => s[exam] !== undefined);
    });
    
    availableExams.forEach((exam) => {
        // استخراج الدرجات من البنية الجديدة (مع دعم البنية القديمة)
        const scores = students.map(s => {
            const examData = s[exam];
            if (typeof examData === 'object' && examData.score !== undefined) {
                return examData.score; // البنية الجديدة
            } else if (typeof examData === 'number') {
                return examData; // البنية القديمة
            }
            return undefined;
        }).filter(score => score !== undefined);
        
        if (scores.length > 0) {
            const maxScore = Math.max(...scores);
            const minScore = Math.min(...scores);
            const avgScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
            
            statsHTML += `
                <div class="col-md-4 mb-3">
                    <div class="stat-box bg-light">
                        <h6 class="text-primary">${examNames[exam] || `اختبار ${exam.replace('exam', '')}`}</h6>
                        <div class="row text-center">
                            <div class="col-4">
                                <div class="text-success fw-bold">${maxScore}%</div>
                                <small class="text-muted">أعلى درجة</small>
                            </div>
                            <div class="col-4">
                                <div class="text-warning fw-bold">${avgScore}%</div>
                                <small class="text-muted">المتوسط</small>
                            </div>
                            <div class="col-4">
                                <div class="text-danger fw-bold">${minScore}%</div>
                                <small class="text-muted">أدنى درجة</small>
                            </div>
                        </div>
                        <div class="mt-2">
                            <small class="text-muted">عدد الطلاب: ${scores.length}</small>
                        </div>
                    </div>
                </div>
            `;
        }
    });
    
    if (statsHTML === '') {
        statsHTML = '<div class="col-12"><div class="alert alert-info">لا توجد بيانات اختبارات متاحة للفترة المحددة</div></div>';
    }
    
    document.getElementById('schoolStats').innerHTML = statsHTML;
}

// إنشاء نتائج الاختبارات
function generateExamResults(schoolData) {
    const students = schoolData.students;
    const exams = ['exam1', 'exam2', 'exam3', 'exam4', 'exam5', 'exam6', 'exam7', 'exam8', 'exam9'];
    
    let resultsHTML = '<h5 class="mt-4 mb-3">📊 تفاصيل نتائج الاختبارات</h5>';
    
    // عرض نتائج للاختبارات التي تحتوي على بيانات فقط
    const availableExams = exams.filter(exam => {
        return students.some(s => s[exam] !== undefined);
    });
    
    if (availableExams.length === 0) {
        resultsHTML += '<div class="alert alert-info">لا توجد نتائج اختبارات متاحة للفترة المحددة</div>';
    } else {
        availableExams.forEach(exam => {
            // استخراج الدرجات من البنية الجديدة (مع دعم البنية القديمة)
            const scores = students.map(s => {
                const examData = s[exam];
                if (typeof examData === 'object' && examData.score !== undefined) {
                    return examData.score; // البنية الجديدة
                } else if (typeof examData === 'number') {
                    return examData; // البنية القديمة
                }
                return undefined;
            }).filter(score => score !== undefined);
            
            if (scores.length > 0) {
                const participationRate = Math.round((scores.length / students.length) * 100);
                const avgScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
                
                resultsHTML += `
                    <div class="school-report">
                        <div class="row align-items-center">
                            <div class="col-md-4">
                                <h6 class="mb-1">${examNames[exam] || `اختبار ${exam.replace('exam', '')}`}</h6>
                                <small class="text-muted">اختبار ${exam.replace('exam', '')}</small>
                            </div>
                            <div class="col-md-2 text-center">
                                <div class="fw-bold text-primary">${scores.length}</div>
                                <small class="text-muted">طالب</small>
                            </div>
                            <div class="col-md-2 text-center">
                                <div class="fw-bold text-success">${Math.max(...scores)}%</div>
                                <small class="text-muted">أعلى درجة</small>
                            </div>
                            <div class="col-md-2 text-center">
                                <div class="fw-bold text-danger">${Math.min(...scores)}%</div>
                                <small class="text-muted">أدنى درجة</small>
                            </div>
                            <div class="col-md-2 text-center">
                                <div class="fw-bold text-info">${avgScore}%</div>
                                <small class="text-muted">المتوسط</small>
                            </div>
                        </div>
                        <div class="mt-3">
                            <div class="progress-bar-custom">
                                <div class="progress-fill" style="width: ${participationRate}%"></div>
                            </div>
                            <small class="text-muted">نسبة المشاركة: ${participationRate}%</small>
                        </div>
                    </div>
                `;
            }
        });
    }
    
    document.getElementById('examResults').innerHTML = resultsHTML;
}

// إنشاء قائمة الطلاب
function generateStudentsList(schoolData) {
    let studentsHTML = '<h5 class="mt-4 mb-3">👥 قائمة الطلاب والدرجات</h5>';
    
    if (schoolData.students.length === 0) {
        studentsHTML += '<div class="alert alert-info">لا توجد بيانات طلاب متاحة للفترة المحددة</div>';
        document.getElementById('studentsList').innerHTML = studentsHTML;
        return;
    }
    
    // تحديد الاختبارات المتاحة
    const allExams = ['exam1', 'exam2', 'exam3', 'exam4', 'exam5', 'exam6', 'exam7', 'exam8', 'exam9'];
    const availableExams = allExams.filter(exam => {
        return schoolData.students.some(s => s[exam] !== undefined);
    });
    
    studentsHTML += `
        <div class="table-responsive">
            <table class="table table-striped">
                <thead class="table-primary">
                    <tr>
                        <th>اسم الطالب</th>
                        <th>تاريخ الاختبار</th>
    `;
    
    // إضافة أعمدة للاختبارات المتاحة
    availableExams.forEach(exam => {
        studentsHTML += `<th>${examNames[exam] || `اختبار ${exam.replace('exam', '')}`}</th>`;
    });
    
    studentsHTML += `
                        <th>المتوسط</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    schoolData.students.forEach(student => {
        // استخراج الدرجات من البنية الجديدة (مع دعم البنية القديمة)
        const scores = [];
        const examCells = [];
        let studentDate = '';
        
        availableExams.forEach(exam => {
            const examData = student[exam];
            let score = null;
            
            if (typeof examData === 'object' && examData.score !== undefined) {
                score = examData.score;
                if (examData.date && !studentDate) {
                    studentDate = examData.date;
                }
            } else if (typeof examData === 'number') {
                score = examData;
            }
            
            if (score !== null) {
                scores.push(score);
                examCells.push(`${score}%`);
            } else {
                examCells.push('-');
            }
        });
        
        const average = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
        
        studentsHTML += `
            <tr>
                <td class="fw-bold">${student.name}</td>
                <td><small class="text-muted">${studentDate || 'غير محدد'}</small></td>
        `;
        
        examCells.forEach(cell => {
            studentsHTML += `<td>${cell}</td>`;
        });
        
        studentsHTML += `
                <td><span class="badge bg-primary">${average}%</span></td>
            </tr>
        `;
    });
    
    studentsHTML += '</tbody></table></div>';
    
    document.getElementById('studentsList').innerHTML = studentsHTML;
}

// إنشاء تقرير المحافظة
async function generateGovernorateReport() {
    // إظهار مؤشر التحميل
    showLoadingIndicator('جاري تحميل بيانات المحافظة...');
    
    try {
        // تحديث البيانات من النظام المزدوج
        examResults = await getExamResults();
        
        // إخفاء تقرير المدرسة وإظهار تقرير المحافظة
        document.getElementById('schoolReport').style.display = 'none';
        document.getElementById('governorateReport').style.display = 'block';
        
        // إحصائيات المحافظة
        generateGovernorateStats();
        
        // مقارنة المدارس
        generateSchoolsComparison();
        
    } catch (error) {
        console.error('خطأ في إنشاء تقرير المحافظة:', error);
        showErrorModal('حدث خطأ في تحميل بيانات المحافظة');
    } finally {
        hideLoadingIndicator();
    }
}

// إنشاء إحصائيات المحافظة
function generateGovernorateStats() {
    const totalSchools = Object.keys(examResults).length;
    
    // التحقق من وجود بيانات
    if (totalSchools === 0) {
        const noDataHTML = `
            <div class="col-12">
                <div class="alert alert-info text-center">
                    <i class="fas fa-info-circle me-2"></i>
                    لا توجد بيانات متاحة حالياً. سيتم عرض الإحصائيات عند توفر نتائج الاختبارات.
                </div>
            </div>
        `;
        document.getElementById('governorateStats').innerHTML = noDataHTML;
        return;
    }
    
    let totalStudents = 0;
    let totalExams = 0;
    const allExams = ['exam1', 'exam2', 'exam3', 'exam4', 'exam5', 'exam6', 'exam7', 'exam8', 'exam9'];
    
    Object.values(examResults).forEach(school => {
        totalStudents += school.students.length;
        school.students.forEach(student => {
            allExams.forEach(exam => {
                if (student[exam] !== undefined) totalExams++;
            });
        });
    });
    
    const avgParticipationRate = totalStudents > 0 ? Math.round((totalExams / (totalStudents * allExams.length)) * 100) : 0;
    
    const statsHTML = `
        <div class="col-md-3">
            <div class="stat-box bg-primary text-white">
                <div class="stat-number">${totalSchools}</div>
                <div class="stat-label">مدرسة مشاركة</div>
            </div>
        </div>
        <div class="col-md-3">
            <div class="stat-box bg-success text-white">
                <div class="stat-number">${totalStudents}</div>
                <div class="stat-label">إجمالي الطلاب</div>
            </div>
        </div>
        <div class="col-md-3">
            <div class="stat-box bg-info text-white">
                <div class="stat-number">${totalExams}</div>
                <div class="stat-label">إجمالي الاختبارات</div>
            </div>
        </div>
        <div class="col-md-3">
            <div class="stat-box bg-warning text-white">
                <div class="stat-number">${avgParticipationRate}%</div>
                <div class="stat-label">نسبة المشاركة</div>
            </div>
        </div>
    `;
    
    document.getElementById('governorateStats').innerHTML = statsHTML;
}

// إنشاء مقارنة المدارس
function generateSchoolsComparison() {
    let comparisonHTML = '<h5 class="mb-3">🏫 مقارنة أداء المدارس</h5>';
    
    if (Object.keys(examResults).length === 0) {
        comparisonHTML += '<div class="alert alert-info">لا توجد بيانات مدارس متاحة للفترة المحددة</div>';
    } else {
        // حساب الأداء لكل مدرسة وتخزينها في مصفوفة
        const schoolsPerformance = [];
        
        Object.entries(examResults).forEach(([schoolCode, schoolData]) => {
            const students = schoolData.students;
            const allExams = ['exam1', 'exam2', 'exam3', 'exam4', 'exam5', 'exam6', 'exam7', 'exam8', 'exam9'];
            
            let totalScores = 0;
            let totalExams = 0;
            
            students.forEach(student => {
                allExams.forEach(exam => {
                    const examData = student[exam];
                    if (examData !== undefined) {
                        let score = 0;
                        if (typeof examData === 'object' && examData.score !== undefined) {
                            score = examData.score;
                        } else if (typeof examData === 'number') {
                            score = examData;
                        }
                        
                        if (score > 0) {
                            totalScores += score;
                            totalExams++;
                        }
                    }
                });
            });
            
            const averageScore = totalExams > 0 ? Math.round(totalScores / totalExams) : 0;
            const participationRate = students.length > 0 ? Math.round((totalExams / (students.length * allExams.length)) * 100) : 0;
            
            schoolsPerformance.push({
                schoolCode,
                schoolName: schoolNames[schoolCode] || 'مدرسة غير معروفة',
                studentsCount: students.length,
                totalExams,
                averageScore,
                participationRate
            });
        });
        
        // ترتيب المدارس من الأعلى أداءً إلى الأدنى (حسب متوسط الدرجات)
        schoolsPerformance.sort((a, b) => b.averageScore - a.averageScore);
        
        // عرض المدارس المرتبة
        let rank = 1;
        schoolsPerformance.forEach(school => {
            // تحديد لون الترتيب
            let rankBadge = '';
            if (rank === 1) {
                rankBadge = '<span class="badge bg-warning text-dark me-2">🥇 الأول</span>';
            } else if (rank === 2) {
                rankBadge = '<span class="badge bg-secondary me-2">🥈 الثاني</span>';
            } else if (rank === 3) {
                rankBadge = '<span class="badge bg-danger me-2">🥉 الثالث</span>';
            } else {
                rankBadge = `<span class="badge bg-light text-dark me-2">#${rank}</span>`;
            }
            
            comparisonHTML += `
                <div class="school-report">
                    <div class="row align-items-center">
                        <div class="col-md-5">
                            ${rankBadge}
                            <h6 class="mb-1 d-inline">${school.schoolName}</h6>
                            <br>
                            <small class="text-muted">رمز المدرسة: ${school.schoolCode}</small>
                        </div>
                        <div class="col-md-2 text-center">
                            <div class="fw-bold text-primary">${school.studentsCount}</div>
                            <small class="text-muted">طالب</small>
                        </div>
                        <div class="col-md-2 text-center">
                            <div class="fw-bold text-success">${school.totalExams}</div>
                            <small class="text-muted">اختبار مكتمل</small>
                        </div>
                        <div class="col-md-2 text-center">
                            <div class="fw-bold text-info">${school.averageScore}%</div>
                            <small class="text-muted">متوسط الدرجات</small>
                        </div>
                        <div class="col-md-1 text-center">
                            <div class="fw-bold text-warning">${school.participationRate}%</div>
                            <small class="text-muted">المشاركة</small>
                        </div>
                    </div>
                    <div class="mt-3">
                        <div class="progress-bar-custom">
                            <div class="progress-fill" style="width: ${school.averageScore}%"></div>
                        </div>
                    </div>
                </div>
            `;
            rank++;
        });
    }
    
    document.getElementById('schoolsComparison').innerHTML = comparisonHTML;
}

// دالة لجمع النتائج من جميع الاختبارات المحفوظة في localStorage
function collectAllExamResults() {
    let allResults = {};
    
    // قائمة الاختبارات
    const examIds = ['exam1', 'exam2', 'exam3', 'exam4', 'exam5', 'exam6', 'exam7', 'exam8', 'exam9'];
    
    // جلب جميع المفاتيح من localStorage
    const allKeys = Object.keys(localStorage);
    
    // البحث عن جميع نتائج الاختبارات بالطريقة الجديدة (مفاتيح فريدة)
    examIds.forEach(examId => {
        // البحث عن جميع النتائج لهذا الاختبار
        const examResultKeys = allKeys.filter(key => key.startsWith(`${examId}_result_`));
        
        console.log(`تم العثور على ${examResultKeys.length} نتيجة لـ ${examId}:`, examResultKeys);
        
        examResultKeys.forEach(resultKey => {
            try {
                const resultData = JSON.parse(localStorage.getItem(resultKey));
                
                if (resultData && resultData.schoolCode && resultData.studentName && resultData.score !== undefined) {
                    const schoolCode = resultData.schoolCode;
                    const studentName = resultData.studentName;
                    const score = resultData.score;
                    const timestamp = resultData.timestamp || new Date().toISOString();
                    
                    // تطبيق الخصوصية: إظهار بيانات المدرسة المسجلة فقط
                    // للمدارس العادية: فقط بيانات مدرستهم
                    // لمدير النظام: إذا اختار مدرسة معينة، فقط بيانات تلك المدرسة، وإلا جميع المدارس
                    const targetSchoolCode = isAdmin ? selectedSchoolForReport : currentSchoolCode;
                    if (targetSchoolCode && schoolCode !== targetSchoolCode) {
                        return; // تخطي بيانات المدارس الأخرى
                    }
                    
                    // التحقق من الفترة الزمنية
                    if (isWithinTimePeriod(timestamp, selectedTimePeriod)) {
                        // إضافة النتيجة للبيانات المجمعة
                        if (!allResults[schoolCode]) {
                            allResults[schoolCode] = { students: [] };
                        }
                        
                        // البحث عن الطالب بالاسم فقط (بدون الطابع الزمني لتجميع النتائج)
                        let student = allResults[schoolCode].students.find(s => s.name === studentName);
                        
                        if (!student) {
                            student = { 
                                name: studentName
                            };
                            allResults[schoolCode].students.push(student);
                        }
                        
                        // حفظ البيانات مع الطابع الزمني
                        student[examId] = {
                            score: score,
                            timestamp: timestamp,
                            date: new Date(timestamp).toLocaleDateString('ar-SA')
                        };
                        
                        console.log(`تمت إضافة نتيجة ${studentName} في ${examId}: ${score}%`);
                    }
                }
            } catch (e) {
                console.log(`خطأ في قراءة بيانات ${resultKey}:`, e);
            }
        });
    });
    
    // للتوافق مع النظام القديم - جلب النتائج بالطريقة القديمة أيضاً
    examIds.forEach(examId => {
        const examKey = `${examId}_studentInfo`;
        const savedInfo = localStorage.getItem(examKey);
        
        if (savedInfo) {
            try {
                const studentInfo = JSON.parse(savedInfo);
                const schoolCode = studentInfo.schoolCode;
                const studentName = studentInfo.studentName;
                
                // تطبيق الخصوصية: إظهار بيانات المدرسة المسجلة فقط
                // للمدارس العادية: فقط بيانات مدرستهم
                // لمدير النظام: إذا اختار مدرسة معينة، فقط بيانات تلك المدرسة، وإلا جميع المدارس
                const targetSchoolCode = isAdmin ? selectedSchoolForReport : currentSchoolCode;
                if (targetSchoolCode && schoolCode !== targetSchoolCode) {
                    return; // تخطي بيانات المدارس الأخرى
                }
                
                // جلب الدرجة والطابع الزمني
                const scoreKey = `${examId}_finalScore`;
                const timestampKey = `${examId}_timestamp`;
                const savedScore = localStorage.getItem(scoreKey);
                const savedTimestamp = localStorage.getItem(timestampKey) || new Date().toISOString();
                
                if (savedScore && schoolCode && studentName) {
                    const score = parseInt(savedScore);
                    
                    // التحقق من الفترة الزمنية
                    if (isWithinTimePeriod(savedTimestamp, selectedTimePeriod)) {
                        // إضافة النتيجة للبيانات المجمعة
                        if (!allResults[schoolCode]) {
                            allResults[schoolCode] = { students: [] };
                        }
                        
                        // البحث عن الطالب بالاسم فقط (بدون الطابع الزمني لتجميع النتائج)
                        let student = allResults[schoolCode].students.find(s => s.name === studentName);
                        
                        if (!student) {
                            student = { 
                                name: studentName
                            };
                            allResults[schoolCode].students.push(student);
                        }
                        
                        // التحقق من عدم وجود النتيجة مسبقاً (لتجنب التكرار)
                        if (!student[examId]) {
                            student[examId] = {
                                score: score,
                                timestamp: savedTimestamp,
                                date: new Date(savedTimestamp).toLocaleDateString('ar-SA')
                            };
                            
                            console.log(`تمت إضافة نتيجة قديمة ${studentName} في ${examId}: ${score}%`);
                        }
                    }
                }
            } catch (e) {
                console.log(`خطأ في قراءة بيانات ${examId}:`, e);
            }
        }
    });
    
    // حفظ البيانات المجمعة
    if (Object.keys(allResults).length > 0) {
        localStorage.setItem('allExamResults', JSON.stringify(allResults));
        console.log('تم جمع وحفظ نتائج الاختبارات:', allResults);
        console.log(`إجمالي المدارس: ${Object.keys(allResults).length}`);
        Object.entries(allResults).forEach(([schoolCode, schoolData]) => {
            console.log(`المدرسة ${schoolCode}: ${schoolData.students.length} طالب`);
        });
        return allResults;
    }
    
    return null;
}

// دالة تحديث البيانات (متاحة للاستدعاء من HTML)
function refreshExamData() {
    const collectedData = collectAllExamResults();
    if (collectedData) {
        examResults = collectedData;
        console.log('تم تحديث بيانات التحليل من النتائج المحفوظة للفترة:', selectedTimePeriod);
        
        // إعادة إنشاء التقرير إذا كان معروضاً
        const reportsContainer = document.getElementById('reportsContainer');
        if (reportsContainer.style.display !== 'none') {
            generateReport();
        }
        
        // إظهار رسالة نجاح
        showSuccessMessage('تم تحديث البيانات بنجاح!');
    } else {
        examResults = getExamResults(); // تحميل البيانات الحقيقية فقط
        console.log('لا توجد نتائج محفوظة');
        showSuccessMessage('لا توجد بيانات متاحة حالياً');
    }
}

// دالة لإظهار رسالة نجاح
function showSuccessMessage(message) {
    // إنشاء عنصر الرسالة
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success alert-dismissible fade show position-fixed';
    alertDiv.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    alertDiv.innerHTML = `
        <i class="fas fa-check-circle me-2"></i>${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    // إضافة الرسالة للصفحة
    document.body.appendChild(alertDiv);
    
    // إزالة الرسالة تلقائياً بعد 3 ثوان
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.parentNode.removeChild(alertDiv);
        }
    }, 3000);
}

// دالة لإظهار رسالة خطأ في نافذة منبثقة
function showErrorModal(message) {
    document.getElementById('errorMessage').textContent = message;
    const errorModal = new bootstrap.Modal(document.getElementById('errorModal'));
    errorModal.show();
}

// دالة للحصول على مؤشر مصدر البيانات
function getDataSourceIndicator() {
    if (window.storageManager) {
        const status = window.storageManager.getStatus();
        
        if (status.isFirebaseReady && status.isOnline) {
            return '<span class="badge bg-success"><i class="fas fa-cloud"></i> بيانات مركزية</span>';
        } else if (status.pendingSync > 0) {
            return `<span class="badge bg-warning"><i class="fas fa-sync-alt"></i> محلي (${status.pendingSync} معلق)</span>`;
        } else {
            return '<span class="badge bg-secondary"><i class="fas fa-hdd"></i> بيانات محلية</span>';
        }
    }
    return '<span class="badge bg-secondary"><i class="fas fa-hdd"></i> بيانات محلية</span>';
}

// دالة لإظهار مؤشر التحميل
function showLoadingIndicator(message = 'جاري التحميل...') {
    const loadingHTML = `
        <div id="loading-indicator" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; 
             background: rgba(0,0,0,0.5); z-index: 9999; display: flex; justify-content: center; align-items: center;">
            <div style="background: white; padding: 30px; border-radius: 10px; text-align: center;">
                <div class="spinner-border text-primary mb-3" role="status"></div>
                <p class="mb-0">${message}</p>
            </div>
        </div>
    `;
    
    // إزالة المؤشر القديم إن وجد
    const oldIndicator = document.getElementById('loading-indicator');
    if (oldIndicator) {
        oldIndicator.remove();
    }
    
    // إضافة المؤشر الجديد
    document.body.insertAdjacentHTML('beforeend', loadingHTML);
}

// دالة لإخفاء مؤشر التحميل
function hideLoadingIndicator() {
    const indicator = document.getElementById('loading-indicator');
    if (indicator) {
        indicator.remove();
    }
}

// دوال نظام تسجيل الدخول
function loginSchool() {
    const schoolCode = document.getElementById('loginSchoolCode').value;
    const password = document.getElementById('loginPassword').value;
    
    if (!schoolCode) {
        showErrorModal('يرجى اختيار رمز المدرسة');
        return;
    }
    
    if (!password) {
        showErrorModal('يرجى إدخال كلمة المرور');
        return;
    }
    
    // التحقق من كلمة المرور
    const expectedPassword = schoolCode === 'admin' ? 'moe@scadmin' : `moe@sc${schoolCode}`;
    
    if (password !== expectedPassword) {
        showErrorModal('كلمة المرور غير صحيحة');
        return;
    }
    
    // تسجيل الدخول
    currentSchoolCode = schoolCode;
    isAdmin = schoolCode === 'admin';
    
    // حفظ حالة تسجيل الدخول
    localStorage.setItem('currentSchoolCode', schoolCode);
    localStorage.setItem('isAdmin', isAdmin.toString());
    
    // إخفاء شاشة تسجيل الدخول وإظهار لوحة التحكم
    document.getElementById('schoolLogin').style.display = 'none';
    document.getElementById('controlPanel').style.display = 'block';
    
    // تحديث معلومات المدرسة المسجلة
    const schoolName = isAdmin ? 'مدير النظام' : schoolNames[schoolCode] || 'مدرسة غير معروفة';
    document.getElementById('loggedInSchool').textContent = schoolName;
    
    // تحديث اسم المدرسة في رسالة الترحيب
    document.getElementById('schoolNameWelcome').textContent = schoolName;
    
    // تحديث اسم المدرسة في القائمة المنسدلة
    document.getElementById('dropdownSchoolName').textContent = schoolName;
    
    // إظهار/إخفاء خيار المحافظة حسب نوع المستخدم
    const governorateOption = document.getElementById('governorateOption');
    if (governorateOption) {
        if (isAdmin) {
            governorateOption.style.display = 'block';
        } else {
            governorateOption.style.display = 'none';
        }
    }
    
    // لا نعين نوع تحليل افتراضي لمدير النظام - يختار بنفسه
    
    // تحديث البيانات
    refreshExamData();
    
    showSuccessMessage(`مرحباً بك ${schoolName}`);
}

function logoutSchool() {
    // مسح حالة تسجيل الدخول
    currentSchoolCode = null;
    isAdmin = false;
    localStorage.removeItem('currentSchoolCode');
    localStorage.removeItem('isAdmin');
    
    // إخفاء لوحة التحكم والتقارير وإظهار شاشة تسجيل الدخول
    document.getElementById('controlPanel').style.display = 'none';
    document.getElementById('reportsContainer').style.display = 'none';
    document.getElementById('schoolLogin').style.display = 'block';
    
    // إعادة تعيين القوائم
    document.getElementById('loginSchoolCode').value = '';
    document.getElementById('loginPassword').value = '';
    document.getElementById('analysisType').value = '';
    
    showSuccessMessage('تم تسجيل الخروج بنجاح');
}



// دالة لإظهار/إخفاء كلمة المرور
function togglePasswordVisibility() {
    const passwordInput = document.getElementById('loginPassword');
    const toggleIcon = document.getElementById('passwordToggleIcon');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.className = 'fas fa-eye-slash';
    } else {
        passwordInput.type = 'password';
        toggleIcon.className = 'fas fa-eye';
    }
}

function checkLoginStatus() {
    const savedSchoolCode = localStorage.getItem('currentSchoolCode');
    const savedIsAdmin = localStorage.getItem('isAdmin') === 'true';
    
    if (savedSchoolCode) {
        currentSchoolCode = savedSchoolCode;
        isAdmin = savedIsAdmin;
        
        // إخفاء شاشة تسجيل الدخول وإظهار لوحة التحكم
        document.getElementById('schoolLogin').style.display = 'none';
        document.getElementById('controlPanel').style.display = 'block';
        
        // تحديث معلومات المدرسة المسجلة
        const schoolName = isAdmin ? 'مدير النظام' : schoolNames[savedSchoolCode] || 'مدرسة غير معروفة';
        document.getElementById('loggedInSchool').textContent = schoolName;
        
        // تحديث اسم المدرسة في رسالة الترحيب
        document.getElementById('schoolNameWelcome').textContent = schoolName;
        
        // تحديث اسم المدرسة في القائمة المنسدلة
        document.getElementById('dropdownSchoolName').textContent = schoolName;
        
        // إظهار/إخفاء خيار المحافظة حسب نوع المستخدم
        const governorateOption = document.getElementById('governorateOption');
        if (governorateOption) {
            if (isAdmin) {
                governorateOption.style.display = 'block';
            } else {
                governorateOption.style.display = 'none';
            }
        }
        
        // لا نعين نوع تحليل افتراضي لمدير النظام - يختار بنفسه
    }
}

// دالة لمسح جميع البيانات (للاختبار)
function clearAllData() {
    if (!isAdmin) {
        showErrorModal('هذه الوظيفة متاحة فقط لمدير النظام');
        return;
    }
    
    if (confirm('هل أنت متأكد من مسح جميع بيانات الاختبارات؟ هذا الإجراء لا يمكن التراجع عنه.')) {
        const allKeys = Object.keys(localStorage);
        const examKeys = allKeys.filter(key => 
            key.includes('exam') && 
            (key.includes('_result_') || key.includes('_studentInfo') || key.includes('_finalScore') || key.includes('_timestamp'))
        );
        
        examKeys.forEach(key => localStorage.removeItem(key));
        localStorage.removeItem('allExamResults');
        
        showSuccessMessage('تم مسح جميع البيانات بنجاح');
        
        // إعادة تحميل الصفحة
        setTimeout(() => {
            location.reload();
        }, 1500);
    }
}

// دالة للمزامنة اليدوية
async function syncDataManually() {
    const syncBtn = document.getElementById('sync-data-btn');
    
    if (!window.storageManager) {
        showErrorModal('نظام إدارة التخزين غير متاح');
        return;
    }
    
    // تعطيل الزر وإظهار مؤشر التحميل
    syncBtn.disabled = true;
    syncBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري المزامنة...';
    
    try {
        await window.storageManager.syncPendingData();
        showSuccessMessage('تم مزامنة البيانات بنجاح!');
        
        // تحديث مؤشر الحالة
        updateSystemStatus();
        
        // تحديث التقرير إذا كان معروضاً
        const reportsContainer = document.getElementById('reportsContainer');
        if (reportsContainer.style.display !== 'none') {
            await generateReport();
        }
        
    } catch (error) {
        console.error('خطأ في المزامنة:', error);
        showErrorModal('فشل في مزامنة البيانات. تحقق من الاتصال بالإنترنت.');
    } finally {
        // إعادة تفعيل الزر
        syncBtn.disabled = false;
        syncBtn.innerHTML = '<i class="fas fa-sync-alt"></i> مزامنة البيانات';
    }
}

// دالة لتحديث العرض
async function refreshDataDisplay() {
    const refreshBtn = document.getElementById('refresh-data-btn');
    
    // تعطيل الزر وإظهار مؤشر التحميل
    refreshBtn.disabled = true;
    refreshBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري التحديث...';
    
    try {
        // تحديث مؤشر الحالة
        updateSystemStatus();
        
        // إعادة إنشاء التقرير إذا كان معروضاً
        const reportsContainer = document.getElementById('reportsContainer');
        if (reportsContainer.style.display !== 'none') {
            await generateReport();
        }
        
        showSuccessMessage('تم تحديث العرض بنجاح!');
        
    } catch (error) {
        console.error('خطأ في التحديث:', error);
        showErrorModal('فشل في تحديث العرض');
    } finally {
        // إعادة تفعيل الزر
        refreshBtn.disabled = false;
        refreshBtn.innerHTML = '<i class="fas fa-refresh"></i> تحديث العرض';
    }
}