// دالة فتح الاختبار
function openExam(examFile) {
    // التحقق من وجود الملف
    if (examFile === 'exam1.html' || examFile === 'exam2.html' || examFile === 'exam3.html' || examFile === 'exam4.html' || examFile === 'exam5.html' || examFile === 'exam6.html' || examFile === 'exam7.html' || examFile === 'exam8.html' || examFile === 'exam9.html') {
        // فتح الاختبارات المتوفرة
        window.open(examFile, '_blank', 'width=1200,height=800,scrollbars=yes,resizable=yes');
    } else {
        // عرض رسالة للاختبارات الأخرى (غير متوفرة بعد)
        showComingSoonModal(examFile);
    }
}

// عرض نافذة "قريباً"
function showComingSoonModal(examFile) {
    const modal = document.createElement('div');
    modal.className = 'coming-soon-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>🚧 قريباً</h3>
                <button class="close-modal" onclick="closeModal()">&times;</button>
            </div>
            <div class="modal-body">
                <div class="modal-icon">🔜</div>
                <p>هذا الاختبار قيد التطوير وسيكون متاحاً قريباً!</p>
                <p class="modal-note">في الوقت الحالي، يمكنك تجربة الاختبارات المتاحة</p>
            </div>
            <div class="modal-actions">
                <button class="btn-primary" onclick="openExam('exam1.html')">جرب الاختبار المتاح</button>
                <button class="btn-secondary" onclick="closeModal()">إغلاق</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // إضافة تأثير الظهور
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
}

// إغلاق النافذة المنبثقة
function closeModal() {
    const modal = document.querySelector('.coming-soon-modal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

// إضافة أنماط CSS للنافذة المنبثقة
const modalStyles = `
<style>
.coming-soon-modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(5px);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
    opacity: 0;
    transition: opacity 0.3s ease;
}

.coming-soon-modal.show {
    opacity: 1;
}

.modal-content {
    background: white;
    border-radius: 20px;
    padding: 0;
    max-width: 500px;
    width: 90%;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
    transform: scale(0.8);
    transition: transform 0.3s ease;
    overflow: hidden;
}

.coming-soon-modal.show .modal-content {
    transform: scale(1);
}

.modal-header {
    background: linear-gradient(45deg, #667eea, #764ba2);
    color: white;
    padding: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.modal-header h3 {
    margin: 0;
    font-size: 1.5rem;
    font-weight: 700;
}

.close-modal {
    background: none;
    border: none;
    color: white;
    font-size: 2rem;
    cursor: pointer;
    padding: 0;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    transition: background 0.3s ease;
}

.close-modal:hover {
    background: rgba(255, 255, 255, 0.2);
}

.modal-body {
    padding: 30px;
    text-align: center;
}

.modal-icon {
    font-size: 4rem;
    margin-bottom: 20px;
}

.modal-body p {
    font-size: 1.1rem;
    color: #555;
    margin-bottom: 15px;
    line-height: 1.6;
}

.modal-note {
    font-size: 1rem;
    color: #777;
    font-style: italic;
}

.modal-actions {
    padding: 20px 30px 30px;
    display: flex;
    gap: 15px;
    justify-content: center;
}

.modal-actions button {
    padding: 12px 25px;
    border: none;
    border-radius: 8px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    font-family: 'Tajawal', Arial, sans-serif;
}

.btn-primary {
    background: linear-gradient(45deg, #667eea, #764ba2);
    color: white;
}

.btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

.btn-secondary {
    background: #f8f9fa;
    color: #555;
    border: 2px solid #ddd;
}

.btn-secondary:hover {
    background: #e9ecef;
    border-color: #ccc;
}

@media (max-width: 480px) {
    .modal-content {
        width: 95%;
        margin: 20px;
    }
    
    .modal-actions {
        flex-direction: column;
    }
    
    .modal-actions button {
        width: 100%;
    }
}
</style>
`;

// إضافة الأنماط إلى الصفحة
document.head.insertAdjacentHTML('beforeend', modalStyles);

// تأثيرات تفاعلية عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // إضافة تأثير التحميل التدريجي للبطاقات
    const cards = document.querySelectorAll('.exam-card');
    
    // مراقب التقاطع لتأثيرات الحركة
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    // تطبيق المراقب على البطاقات
    cards.forEach(card => {
        observer.observe(card);
    });
    
    // إضافة تأثير النقر على البطاقات
    cards.forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.classList.contains('exam-btn')) {
                const btn = this.querySelector('.exam-btn');
                if (btn) {
                    btn.click();
                }
            }
        });
    });
    
    // تأثير الماوس على البطاقات
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// إضافة تأثير الجسيمات في الخلفية
function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
        overflow: hidden;
    `;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            animation: float-particle ${5 + Math.random() * 10}s linear infinite;
            left: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 5}s;
        `;
        particlesContainer.appendChild(particle);
    }
    
    document.body.appendChild(particlesContainer);
}

// إضافة أنماط الجسيمات
const particleStyles = `
<style>
@keyframes float-particle {
    0% {
        transform: translateY(100vh) rotate(0deg);
        opacity: 0;
    }
    10% {
        opacity: 1;
    }
    90% {
        opacity: 1;
    }
    100% {
        transform: translateY(-100px) rotate(360deg);
        opacity: 0;
    }
}
</style>
`;

document.head.insertAdjacentHTML('beforeend', particleStyles);

// تشغيل تأثير الجسيمات
createParticles();

// إضافة معالج للنقر خارج النافذة المنبثقة
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('coming-soon-modal')) {
        closeModal();
    }
});

// إضافة معالج لمفتاح Escape
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});