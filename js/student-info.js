// ملف مشترك لإدارة معلومات الطالب في جميع الاختبارات

// متغيرات معلومات الطالب
let studentInfo = {
    schoolName: '',
    studentName: ''
};

// معالجة نموذج تسجيل الدخول
function handleStudentInfoSubmit(e, examNumber) {
    e.preventDefault();
    const schoolName = document.getElementById('school-name').value.trim();
    const studentName = document.getElementById('student-name').value.trim();
    
    if (schoolName && studentName) {
        studentInfo.schoolName = schoolName;
        studentInfo.studentName = studentName;
        localStorage.setItem(`exam${examNumber}_studentInfo`, JSON.stringify(studentInfo));
        document.getElementById('login-screen').classList.remove('active');
        document.getElementById('start-screen').classList.add('active');
    }
}

// عرض معلومات الطالب في شاشة النتائج
function displayStudentInfo() {
    const infoDisplay = document.getElementById('student-info-display');
    if (infoDisplay && studentInfo.schoolName && studentInfo.studentName) {
        infoDisplay.innerHTML = `
            <p style="margin: 5px 0; font-size: 18px;"><strong>المدرسة:</strong> ${studentInfo.schoolName}</p>
            <p style="margin: 5px 0; font-size: 18px;"><strong>الطالب:</strong> ${studentInfo.studentName}</p>
        `;
    }
}

// تهيئة نموذج تسجيل الدخول
function initStudentInfoForm(examNumber) {
    const studentForm = document.getElementById('student-info-form');
    if (studentForm) {
        studentForm.addEventListener('submit', function(e) {
            handleStudentInfoSubmit(e, examNumber);
        });
    }
}
