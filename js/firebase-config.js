// تكوين Firebase للمشروع - تم التحديث بالمفاتيح الحقيقية ✅
// مشروع: pirls-2026-exams

const firebaseConfig = {
    // تكوين Firebase الحقيقي - تم التحديث
    apiKey: "AIzaSyAetmzvMq7rur3DP3E5HThDwYQSSIQ-g7s",
    authDomain: "pirls-2026-exams.firebaseapp.com",
    databaseURL: "https://pirls-2026-exams-default-rtdb.firebaseio.com",
    projectId: "pirls-2026-exams",
    storageBucket: "pirls-2026-exams.firebasestorage.app",
    messagingSenderId: "1049406727806",
    appId: "1:1049406727806:web:0006f0a9c5b5dfeeb0da2f"
};

// تهيئة Firebase
let app;
let database;

function initializeFirebase() {
    try {
        // التحقق من وجود Firebase
        if (typeof firebase === 'undefined') {
            console.error('Firebase SDK غير محمل. يرجى التأكد من تحميل Firebase SDK.');
            return false;
        }

        // تهيئة Firebase
        app = firebase.initializeApp(firebaseConfig);
        database = firebase.database();
        
        console.log('تم تهيئة Firebase بنجاح');
        return true;
    } catch (error) {
        console.error('خطأ في تهيئة Firebase:', error);
        return false;
    }
}

// تصدير المتغيرات للاستخدام في ملفات أخرى
window.firebaseApp = app;
window.firebaseDatabase = database;
window.initializeFirebase = initializeFirebase;