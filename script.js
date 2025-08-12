// نظام إدارة المستخدمين
let users = JSON.parse(localStorage.getItem('btstore_users')) || [];
let currentUser = JSON.parse(localStorage.getItem('btstore_currentUser')) || null;
let currentProduct = null;

// تأثير الجسيمات
particlesJS("particles-js", {
    "particles": {
        "number": {
            "value": 80,
            "density": {
                "enable": true,
                "value_area": 800
            }
        },
        "color": {
            "value": "#00a8ff"
        },
        "shape": {
            "type": "circle",
            "stroke": {
                "width": 0,
                "color": "#000000"
            },
            "polygon": {
                "nb_sides": 5
            }
        },
        "opacity": {
            "value": 0.5,
            "random": false,
            "anim": {
                "enable": false,
                "speed": 1,
                "opacity_min": 0.1,
                "sync": false
            }
        },
        "size": {
            "value": 3,
            "random": true,
            "anim": {
                "enable": false,
                "speed": 40,
                "size_min": 0.1,
                "sync": false
            }
        },
        "line_linked": {
            "enable": true,
            "distance": 150,
            "color": "#00a8ff",
            "opacity": 0.4,
            "width": 1
        },
        "move": {
            "enable": true,
            "speed": 2,
            "direction": "none",
            "random": false,
            "straight": false,
            "out_mode": "out",
            "bounce": false,
            "attract": {
                "enable": false,
                "rotateX": 600,
                "rotateY": 1200
            }
        }
    },
    "interactivity": {
        "detect_on": "canvas",
        "events": {
            "onhover": {
                "enable": true,
                "mode": "grab"
            },
            "onclick": {
                "enable": true,
                "mode": "push"
            },
            "resize": true
        },
        "modes": {
            "grab": {
                "distance": 140,
                "line_linked": {
                    "opacity": 1
                }
            },
            "bubble": {
                "distance": 400,
                "size": 40,
                "duration": 2,
                "opacity": 8,
                "speed": 3
            },
            "repulse": {
                "distance": 200,
                "duration": 0.4
            },
            "push": {
                "particles_nb": 4
            },
            "remove": {
                "particles_nb": 2
            }
        }
    },
    "retina_detect": true
});

// تحديث حالة المستخدم في الواجهة
function updateAuthState() {
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const userMenu = document.getElementById('userMenu');
    const userAvatar = document.getElementById('userAvatar');
    
    if (currentUser) {
        loginBtn.style.display = 'none';
        registerBtn.style.display = 'none';
        userMenu.style.display = 'flex';
        userAvatar.textContent = currentUser.username.charAt(0).toUpperCase();
    } else {
        loginBtn.style.display = 'block';
        registerBtn.style.display = 'block';
        userMenu.style.display = 'none';
    }
}

// تسجيل الدخول
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    
    const user = users.find(u => (u.username === username || u.email === username) && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('btstore_currentUser', JSON.stringify(currentUser));
        updateAuthState();
        showNotification(`مرحباً بعودتك، ${user.username}!`, 'success');
        document.getElementById('authSection').style.display = 'none';
        this.reset();
    } else {
        showNotification('اسم المستخدم أو كلمة المرور غير صحيحة!', 'error');
    }
});

// إنشاء حساب
document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('registerUsername').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    
    if (password !== confirmPassword) {
        showNotification('كلمة المرور غير متطابقة!', 'error');
        return;
    }
    
    if (users.some(u => u.username === username)) {
        showNotification('اسم المستخدم موجود مسبقاً!', 'error');
        return;
    }
    
    if (users.some(u => u.email === email)) {
        showNotification('البريد الإلكتروني موجود مسبقاً!', 'error');
        return;
    }
    
    const newUser = { 
        username, 
        email, 
        password, 
        joinDate: new Date().toISOString(),
        purchases: []
    };
    
    users.push(newUser);
    currentUser = newUser;
    
    localStorage.setItem('btstore_users', JSON.stringify(users));
    localStorage.setItem('btstore_currentUser', JSON.stringify(currentUser));
    
    updateAuthState();
    showNotification(`تم إنشاء حسابك بنجاح، ${username}!`, 'success');
    document.getElementById('authSection').style.display = 'none';
    this.reset();
    
    // التبديل إلى تسجيل الدخول تلقائياً
    document.querySelector('.auth-tab[data-tab="login"]').click();
});

// تسجيل الخروج
document.getElementById('logoutBtn').addEventListener('click', function(e) {
    e.preventDefault();
    currentUser = null;
    localStorage.removeItem('btstore_currentUser');
    updateAuthState();
    showNotification('تم تسجيل الخروج بنجاح', 'success');
});

// نظام واجهة التسجيل
const authSection = document.getElementById('authSection');
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const closeAuth = document.getElementById('closeAuth');
const authTabs = document.querySelectorAll('.auth-tab');
const authForms = document.querySelectorAll('.auth-form');

loginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    authSection.style.display = 'flex';
    document.querySelector('.auth-tab[data-tab="login"]').click();
});

registerBtn.addEventListener('click', (e) => {
    e.preventDefault();
    authSection.style.display = 'flex';
    document.querySelector('.auth-tab[data-tab="register"]').click();
});

closeAuth.addEventListener('click', () => {
    authSection.style.display = 'none';
});

authTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        authTabs.forEach(t => t.classList.remove('active'));
        authForms.forEach(f => f.classList.remove('active'));
        
        tab.classList.add('active');
        document.getElementById(`${tab.dataset.tab}Form`).classList.add('active');
    });
});

// التبديل بين تسجيل الدخول وإنشاء حساب
document.getElementById('switchToLogin').addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelector('.auth-tab[data-tab="login"]').click();
});

// إغلاق نافذة التسجيل عند النقر خارجها
authSection.addEventListener('click', (e) => {
    if (e.target === authSection) {
        authSection.style.display = 'none';
    }
});

// منع إغلاق النافذة عند النقر على محتواها
document.querySelector('.auth-box').addEventListener('click', (e) => {
    e.stopPropagation();
});

// نظام الدفع
const checkoutSection = document.getElementById('checkoutSection');
const closeCheckout = document.getElementById('closeCheckout');
const paymentMethods = document.querySelectorAll('.payment-method');
const confirmPaymentBtn = document.getElementById('confirmPayment');

// تفعيل أزرار الشراء
document.querySelectorAll('.btn-buy').forEach(btn => {
    btn.addEventListener('click', function() {
        if (!currentUser) {
            authSection.style.display = 'flex';
            document.querySelector('.auth-tab[data-tab="login"]').click();
            showNotification('يجب تسجيل الدخول أولاً لشراء المنتجات', 'warning');
            return;
        }
        
        currentProduct = {
            id: this.dataset.id,
            name: this.dataset.name,
            price: this.dataset.price,
            image: this.dataset.image
        };
        
        // تحديث واجهة الدفع
        document.getElementById('checkoutProductTitle').textContent = currentProduct.name;
        document.getElementById('checkoutProductPrice').textContent = currentProduct.price + ' ريال';
        document.getElementById('checkoutProductImage').src = currentProduct.image;
        document.getElementById('checkoutTotalPrice').textContent = currentProduct.price + ' ريال';
        
        // عرض واجهة الدفع
        checkoutSection.style.display = 'flex';
    });
});

// إغلاق واجهة الدفع
closeCheckout.addEventListener('click', () => {
    checkoutSection.style.display = 'none';
});

// إغلاق واجهة الدفع عند النقر خارجها
checkoutSection.addEventListener('click', (e) => {
    if (e.target === checkoutSection) {
        checkoutSection.style.display = 'none';
    }
});

// منع إغلاق واجهة الدفع عند النقر داخلها
document.querySelector('.checkout-box').addEventListener('click', (e) => {
    e.stopPropagation();
});

// اختيار طريقة الدفع
paymentMethods.forEach(method => {
    method.addEventListener('click', () => {
        paymentMethods.forEach(m => m.classList.remove('active'));
        method.classList.add('active');
    });
});

// تأكيد الدفع
confirmPaymentBtn.addEventListener('click', () => {
    if (!currentProduct) return;
    
    const selectedMethod = document.querySelector('.payment-method.active').dataset.method;
    
    // إضافة المنتج إلى مشتريات المستخدم
    currentUser.purchases.push({
        productId: currentProduct.id,
        productName: currentProduct.name,
        price: currentProduct.price,
        date: new Date().toISOString(),
        paymentMethod: selectedMethod,
        status: 'pending'
    });
    
    // تحديث بيانات المستخدم
    users = users.map(u => u.username === currentUser.username ? currentUser : u);
    localStorage.setItem('btstore_users', JSON.stringify(users));
    localStorage.setItem('btstore_currentUser', JSON.stringify(currentUser));
    
    // إغلاق واجهة الدفع
    checkoutSection.style.display = 'none';
    
    // عرض إشعار النجاح
    showNotification(`تم شراء ${currentProduct.name} بنجاح! سيتم إرسال التفاصيل إلى بريدك الإلكتروني.`, 'success');
});

// إغلاق الإشعار العلوي
document.getElementById('closeNotice').addEventListener('click', () => {
    document.getElementById('topBar').style.display = 'none';
});

// التنقل السلس
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        if (this.getAttribute('href') === '#') return;
        
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
            
            // تحديث الروابط النشطة
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            this.classList.add('active');
        }
    });
});

// عرض الإشعارات
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// إضافة أنماط الإشعارات
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    .notification {
        position: fixed;
        bottom: 20px;
        left: 20px;
        padding: 15px 25px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        transform: translateY(100px);
        opacity: 0;
        transition: all 0.3s ease;
        z-index: 10000;
        max-width: 90%;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    }
    
    .notification.show {
        transform: translateY(0);
        opacity: 1;
    }
    
    .notification-success {
        background: #28a745;
        border-left: 5px solid #218838;
    }
    
    .notification-error {
        background: #dc3545;
        border-left: 5px solid #c82333;
    }
    
    .notification-warning {
        background: #ffc107;
        border-left: 5px solid #e0a800;
        color: #212529;
    }
`;
document.head.appendChild(notificationStyles);

// تحديث الحالة عند تحميل الصفحة
updateAuthState();

// تحديث الرابط النشط عند التمرير
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 100) {
            currentSection = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
});