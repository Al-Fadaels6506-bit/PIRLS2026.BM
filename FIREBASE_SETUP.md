# دليل إعداد Firebase للنظام المركزي

## الخطوة 1: إنشاء مشروع Firebase

1. اذهب إلى [Firebase Console](https://console.firebase.google.com/)
2. اضغط على "إنشاء مشروع" أو "Create a project"
3. أدخل اسم المشروع: `pirls-2026-exams`
4. اختر إعدادات المشروع حسب الحاجة
5. انتظر حتى يتم إنشاء المشروع

## الخطوة 2: إعداد Realtime Database

1. في لوحة تحكم Firebase، اذهب إلى "Realtime Database"
2. اضغط على "إنشاء قاعدة بيانات" أو "Create Database"
3. اختر الموقع الجغرافي (يفضل أقرب منطقة)
4. ابدأ في وضع الاختبار (Test mode) مؤقتاً

## الخطوة 3: الحصول على مفاتيح التكوين

1. اذهب إلى إعدادات المشروع (Project Settings)
2. انتقل إلى تبويب "عام" (General)
3. في قسم "تطبيقاتك" (Your apps)، اضغط على "إضافة تطبيق" واختر "Web"
4. أدخل اسم التطبيق: `PIRLS Exams Platform`
5. انسخ كائن التكوين الذي يظهر

## الخطوة 4: تحديث ملف التكوين

1. افتح ملف `js/firebase-config.js`
2. استبدل القيم في `firebaseConfig` بالقيم الحقيقية من Firebase:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_ACTUAL_API_KEY",
    authDomain: "pirls-2026-exams.firebaseapp.com",
    databaseURL: "https://pirls-2026-exams-default-rtdb.firebaseio.com/",
    projectId: "pirls-2026-exams",
    storageBucket: "pirls-2026-exams.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

## الخطوة 5: إعداد قواعد الأمان

1. في Realtime Database، اذهب إلى تبويب "القواعد" (Rules)
2. استبدل القواعد الافتراضية بالقواعد التالية:

```json
{
  "rules": {
    "examResults": {
      ".read": true,
      ".write": true,
      "$resultId": {
        ".validate": "newData.hasChildren(['schoolCode', 'studentName', 'examId', 'score', 'timestamp'])"
      }
    }
  }
}
```

**ملاحظة:** هذه قواعد أساسية للاختبار. في الإنتاج، يجب تطبيق قواعد أمان أكثر صرامة.

## الخطوة 6: اختبار النظام

1. افتح صفحة اختبار في المتصفح
2. أكمل اختبار وتأكد من ظهور رسالة "تم حفظ البيانات في Firebase بنجاح" في Console
3. تحقق من قاعدة البيانات في Firebase Console للتأكد من حفظ البيانات
4. افتح صفحة التحليل من جهاز آخر للتأكد من ظهور البيانات

## استكشاف الأخطاء

### إذا لم يعمل Firebase:
- تحقق من صحة مفاتيح التكوين
- تأكد من تفعيل Realtime Database
- تحقق من قواعد الأمان
- افتح Developer Tools وتحقق من رسائل الخطأ في Console

### إذا لم تظهر البيانات:
- تأكد من وجود اتصال إنترنت
- تحقق من حفظ البيانات في Firebase Console
- تأكد من تطابق أسماء المدارس ورموزها

## الميزات المتاحة الآن

✅ **حفظ تلقائي في Firebase** عند توفر الإنترنت  
✅ **حفظ محلي احتياطي** عند انقطاع الإنترنت  
✅ **مزامنة تلقائية** عند عودة الاتصال  
✅ **جمع البيانات من جميع الأجهزة** في صفحة التحليل  
✅ **مؤشرات حالة النظام** (مركزي/محلي/معلق)  
✅ **مؤشرات التحميل** عند جلب البيانات  

## الخطوات التالية (اختيارية)

- إضافة المصادقة للمدارس
- تحسين قواعد الأمان
- إضافة النسخ الاحتياطي
- تحسين واجهة المستخدم