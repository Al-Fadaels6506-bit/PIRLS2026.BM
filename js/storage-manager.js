// مدير التخزين المزدوج - يدير التخزين المحلي والمركزي
class StorageManager {
    constructor() {
        this.isOnline = navigator.onLine;
        this.isFirebaseReady = false;
        this.pendingSync = [];
        
        // مراقبة حالة الاتصال
        this.setupConnectionListeners();
        
        // محاولة تهيئة Firebase
        this.initializeFirebase();
    }

    // تهيئة Firebase
    async initializeFirebase() {
        try {
            // التحقق من وجود Firebase
            if (typeof firebase === 'undefined') {
                console.log('Firebase SDK غير متاح، سيتم استخدام التخزين المحلي فقط');
                return;
            }

            // تهيئة Firebase إذا لم يتم تهيئته
            if (typeof initializeFirebase === 'function') {
                this.isFirebaseReady = initializeFirebase();
            }

            if (this.isFirebaseReady) {
                console.log('StorageManager: Firebase جاهز للاستخدام');
                // محاولة مزامنة البيانات المعلقة
                await this.syncPendingData();
            }
        } catch (error) {
            console.error('خطأ في تهيئة Firebase:', error);
            this.isFirebaseReady = false;
        }
    }

    // إعداد مستمعي حالة الاتصال
    setupConnectionListeners() {
        window.addEventListener('online', () => {
            console.log('تم الاتصال بالإنترنت');
            this.isOnline = true;
            this.syncPendingData();
        });

        window.addEventListener('offline', () => {
            console.log('انقطع الاتصال بالإنترنت');
            this.isOnline = false;
        });
    }

    // حفظ نتيجة اختبار
    async saveExamResult(examData) {
        const timestamp = new Date().toISOString();
        const resultData = {
            ...examData,
            timestamp: timestamp,
            synced: false
        };

        try {
            // محاولة الحفظ في Firebase أولاً
            if (this.isOnline && this.isFirebaseReady) {
                await this.saveToFirebase(resultData);
                resultData.synced = true;
                console.log('تم حفظ البيانات في Firebase بنجاح');
            } else {
                // الحفظ المحلي كبديل
                this.saveToLocal(resultData);
                this.addToPendingSync(resultData);
                console.log('تم حفظ البيانات محلياً، في انتظار المزامنة');
            }
        } catch (error) {
            console.error('خطأ في حفظ البيانات في Firebase، سيتم الحفظ محلياً:', error);
            // الحفظ المحلي كبديل عند الفشل
            this.saveToLocal(resultData);
            this.addToPendingSync(resultData);
        }
    }

    // حفظ البيانات في Firebase
    async saveToFirebase(resultData) {
        if (!this.isFirebaseReady || !window.firebaseDatabase) {
            throw new Error('Firebase غير جاهز');
        }

        const examResultsRef = window.firebaseDatabase.ref('examResults');
        const newResultRef = examResultsRef.push();
        
        await newResultRef.set({
            ...resultData,
            id: newResultRef.key,
            timestamp: firebase.database.ServerValue.TIMESTAMP
        });

        return newResultRef.key;
    }

    // حفظ البيانات محلياً
    saveToLocal(resultData) {
        const uniqueKey = `${resultData.examId}_result_${resultData.timestamp.replace(/[:.]/g, '_')}`;
        localStorage.setItem(uniqueKey, JSON.stringify(resultData));
        
        // الحفظ بالطريقة القديمة للتوافق
        localStorage.setItem(`${resultData.examId}_studentInfo`, JSON.stringify({
            schoolCode: resultData.schoolCode,
            studentName: resultData.studentName
        }));
        localStorage.setItem(`${resultData.examId}_finalScore`, resultData.score.toString());
        localStorage.setItem(`${resultData.examId}_timestamp`, resultData.timestamp);
    }

    // إضافة للمزامنة المعلقة
    addToPendingSync(resultData) {
        const pending = JSON.parse(localStorage.getItem('pendingSync') || '[]');
        const uniqueKey = `${resultData.examId}_result_${resultData.timestamp.replace(/[:.]/g, '_')}`;
        
        if (!pending.includes(uniqueKey)) {
            pending.push(uniqueKey);
            localStorage.setItem('pendingSync', JSON.stringify(pending));
        }
    }

    // مزامنة البيانات المعلقة
    async syncPendingData() {
        if (!this.isOnline || !this.isFirebaseReady) {
            return;
        }

        const pending = JSON.parse(localStorage.getItem('pendingSync') || '[]');
        console.log(`بدء مزامنة ${pending.length} عنصر معلق`);

        for (const key of pending) {
            try {
                const dataStr = localStorage.getItem(key);
                if (dataStr) {
                    const data = JSON.parse(dataStr);
                    if (!data.synced) {
                        await this.saveToFirebase(data);
                        
                        // تحديث البيانات المحلية لتظهر أنها متزامنة
                        data.synced = true;
                        localStorage.setItem(key, JSON.stringify(data));
                        
                        // إزالة من قائمة الانتظار
                        this.removeFromPendingSync(key);
                        console.log(`تم مزامنة: ${key}`);
                    }
                }
            } catch (error) {
                console.error(`فشل في مزامنة ${key}:`, error);
                break; // توقف عند أول خطأ
            }
        }
    }

    // إزالة من المزامنة المعلقة
    removeFromPendingSync(key) {
        const pending = JSON.parse(localStorage.getItem('pendingSync') || '[]');
        const updated = pending.filter(k => k !== key);
        localStorage.setItem('pendingSync', JSON.stringify(updated));
    }

    // جلب البيانات
    async getData(filters = {}) {
        try {
            // محاولة جلب البيانات من Firebase أولاً
            if (this.isOnline && this.isFirebaseReady) {
                return await this.getFromFirebase(filters);
            } else {
                // الرجوع للبيانات المحلية
                return this.getFromLocal(filters);
            }
        } catch (error) {
            console.error('خطأ في جلب البيانات من Firebase، سيتم استخدام البيانات المحلية:', error);
            return this.getFromLocal(filters);
        }
    }

    // جلب البيانات من Firebase
    async getFromFirebase(filters) {
        if (!this.isFirebaseReady || !window.firebaseDatabase) {
            throw new Error('Firebase غير جاهز');
        }

        let query = window.firebaseDatabase.ref('examResults');

        // تطبيق فلاتر المدرسة
        if (filters.schoolCode) {
            query = query.orderByChild('schoolCode').equalTo(filters.schoolCode);
        }

        const snapshot = await query.once('value');
        return this.processFirebaseSnapshot(snapshot, filters);
    }

    // معالجة البيانات من Firebase
    processFirebaseSnapshot(snapshot, filters) {
        const results = {};
        
        snapshot.forEach(child => {
            const data = child.val();
            
            // تطبيق فلتر الوقت
            if (filters.timePeriod && !this.isWithinTimePeriod(data.timestamp, filters.timePeriod)) {
                return;
            }

            const schoolCode = data.schoolCode;
            
            if (!results[schoolCode]) {
                results[schoolCode] = { students: [] };
            }

            // البحث عن الطالب أو إنشاؤه
            let student = results[schoolCode].students.find(s => s.name === data.studentName);
            if (!student) {
                student = { name: data.studentName };
                results[schoolCode].students.push(student);
            }

            // إضافة نتيجة الاختبار
            student[data.examId] = {
                score: data.score,
                timestamp: data.timestamp,
                date: new Date(data.timestamp).toLocaleDateString('ar-SA')
            };
        });

        return results;
    }

    // جلب البيانات المحلية
    getFromLocal(filters) {
        const allKeys = Object.keys(localStorage);
        const examKeys = allKeys.filter(key => key.includes('_result_'));
        const results = {};

        examKeys.forEach(key => {
            try {
                const data = JSON.parse(localStorage.getItem(key));
                
                // تطبيق فلاتر
                if (filters.schoolCode && data.schoolCode !== filters.schoolCode) return;
                if (filters.timePeriod && !this.isWithinTimePeriod(data.timestamp, filters.timePeriod)) return;

                const schoolCode = data.schoolCode;
                
                if (!results[schoolCode]) {
                    results[schoolCode] = { students: [] };
                }

                let student = results[schoolCode].students.find(s => s.name === data.studentName);
                if (!student) {
                    student = { name: data.studentName };
                    results[schoolCode].students.push(student);
                }

                student[data.examId] = {
                    score: data.score,
                    timestamp: data.timestamp,
                    date: new Date(data.timestamp).toLocaleDateString('ar-SA')
                };
            } catch (e) {
                console.log('خطأ في قراءة البيانات المحلية:', e);
            }
        });

        return results;
    }

    // التحقق من الفترة الزمنية
    isWithinTimePeriod(timestamp, period) {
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

    // الحصول على حالة النظام
    getStatus() {
        return {
            isOnline: this.isOnline,
            isFirebaseReady: this.isFirebaseReady,
            pendingSync: JSON.parse(localStorage.getItem('pendingSync') || '[]').length
        };
    }
}

// إنشاء مثيل عام من StorageManager
window.storageManager = new StorageManager();