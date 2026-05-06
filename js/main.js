// Asosiy JavaScript funksiyalari (bosh sahifa va umumiy ishlar)
document.addEventListener('DOMContentLoaded', function() {
    updateCartUI();

    // URL'dan kategoriyani olish (products.html uchun)
    if (document.getElementById('productGrid')) {
        var cat = getCategoryFromURL();
        if (typeof filterProducts === 'function') {
            filterProducts(cat || 'all');
        }
    }

    // Bosh sahifa uchun mashhur mahsulotlar
    if (document.getElementById('featuredGrid')) {
        renderFeaturedProducts();
    }

    // Mobile menu toggle
    var anchors = document.querySelectorAll('a[href^="#"]');
    for (var i = 0; i < anchors.length; i++) {
        anchors[i].addEventListener('click', function(e) {
            var href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                var target = document.querySelector(href);
                if (target) target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
});

// Mobil menyuni ochish/yopish (hamburger menu)
function toggleMenu() {
    var menu = document.getElementById('mobileMenu');
    if (menu) menu.classList.toggle('open');
}

// O'lchamlar jadvali tablarini almashtirish (tops/pants)
function showChart(type) {
    var tops = document.getElementById('topsChart');
    var pants = document.getElementById('pantsChart');
    var tabs = document.querySelectorAll('.chart-tab');

    if (tops) tops.classList.toggle('hidden', type !== 'tops');
    if (pants) pants.classList.toggle('hidden', type !== 'pants');

    for (var i = 0; i < tabs.length; i++) tabs[i].classList.remove('active');
    if (type === 'tops' && tabs[0]) tabs[0].classList.add('active');
    if (type === 'pants' && tabs[1]) tabs[1].classList.add('active');
}

// Bosh sahifadagi "Mashhur mahsulotlar"ni chizish
function renderFeaturedProducts() {
    var grid = document.getElementById('featuredGrid');
    if (!grid) return;
    
    if (typeof productsDB === 'undefined') {
        console.error('productsDB not loaded');
        return;
    }
    
    productsDB.onDBReady(function() {
        var products = productsDB.getProducts();
        // First 4 products as featured
        var featured = products.slice(0, 4);
        var html = '';
        for (var i = 0; i < featured.length; i++) {
            html += renderProductCard(featured[i]);
        }
        grid.innerHTML = html;
    });
}

// Aloqa formasi orqali xabar yuborish (soddalashtirilgan)
function sendMessage(e) {
    e.preventDefault();
    showNotification('Xabaringiz yuborildi!');
    e.target.reset();
}

// Chat Assistant (mahsulot sahifasi uchun) - suhbat oynasini boshqarish
var chatOpen = false;

// Chat oynasini ochish/yopish (pastki o'ng burchadagi FAB tugmasi)
function toggleChat() {
    var chat = document.getElementById('chatWindow');
    if (chat) {
        chat.classList.toggle('open');
        chatOpen = chat.classList.contains('open');
        if (chatOpen && !chat.dataset.init) {
            chat.dataset.init = '1';
            addBotMessage('Salom! 👋 Bu mahsulot haqida savollaringiz bormi? O\'lcham tanlashda yordamim kerakmi?');
        }
    }
}

// Chatga bot (assistant) xabarini qo'shish
function addBotMessage(text) {
    var messages = document.getElementById('chatMessages');
    if (!messages) return;
    var div = document.createElement('div');
    div.className = 'chat-msg bot';
    div.innerHTML = '<div class="msg-bubble">' + text + '</div>';
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
}

// Chatga foydalanuvchi xabarini qo'shish
function addUserMessage(text) {
    var messages = document.getElementById('chatMessages');
    if (!messages) return;
    var div = document.createElement('div');
    div.className = 'chat-msg user';
    div.innerHTML = '<div class="msg-bubble">' + text + '</div>';
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
}

// Chatdagi xabarni yuborish va bot javobini olish
function sendChatMessage() {
    var input = document.getElementById('chatInput');
    if (!input || !input.value.trim()) return;

    var text = input.value.trim();
    input.value = '';
    addUserMessage(text);

    // Javob berish (soddalashtirilgan)
    setTimeout(function() {
        var response = getChatResponse(text.toLowerCase());
        addBotMessage(response);
    }, 500);
}

// Foydalanuvchi xabariga qarab bot javobini aniqlash (soddalashtirilgan AI)
function getChatResponse(msg) {
    if (msg.indexOf('material') !== -1 || msg.indexOf('materiali') !== -1) {
        return 'Bu mahsulot sifatli materialdan tayyorlangan. 95% paxta va 5% elastan. Yoz faslida ham qulay, nafas oladi ✅';
    }
    if (msg.indexOf('o\'lcham') !== -1 || msg.indexOf('olcham') !== -1) {
        return 'O\'lcham tanlashda yordam beraman! Ko\'krak va bel o\'lchamingizni aytasizmi? 📏 Sizga aniq o\'lcham tavsiya qilaman.';
    }
    if (msg.indexOf('stok') !== -1 || msg.indexOf('mavjud') !== -1) {
        return 'Ha! Hozirda tanlangan o\'lchamda mahsulot mavjud. Tez buyurtma bering, ular tez tugaydi! ⚡';
    }
    if (msg.indexOf('yetkazib') !== -1 || msg.indexOf('yetqazib') !== -1) {
        return 'Toshkent shahri ichida yetkazib berish 1-2 kun ichida amalga oshiriladi 🚚 Bugun buyurtma bersangiz, ertaga yetadi!';
    }
    if (msg.indexOf('narx') !== -1 || msg.indexOf('chegirma') !== -1) {
        return 'Hozirda mahsulot chegirma bilan sotilmoqda 🎉 Kupon kodingiz bo\'lsa, qo\'shimcha chegirma qo\'llanadi.';
    }
    if (msg.indexOf('qaytar') !== -1) {
        return 'Ha, albatta! Sotib olingan kundan boshlab 14 kun ichida qaytara olasiz. Mahsulot ishlatilmagan va original qadoqda bo\'lishi kerak ✅';
    }
    return 'Bu savol bo\'yicha menejerimizni chaqirayinmi? Telefon orqali tezda yordam berishadi 📞';
}
