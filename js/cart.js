// Savat funksiyalari (barcha savat bilan ishlovchi funksiyalar)
var cart = []; // Savat massivi (localStorage dan yuklanadi)
try { cart = JSON.parse(localStorage.getItem('cart')) || []; } catch(e) {}

// Savatni localStorage ga saqlash (brauzer yopilganda ham saqlanib qolishi uchun)
function saveCart() {
    try { localStorage.setItem('cart', JSON.stringify(cart)); } catch(e) {}
}

// ID bo'yicha mahsulot topish (SQL bazasidan)
function findProduct(id) {
    if (typeof productsDB !== 'undefined') {
        return productsDB.getProductById(id);
    }
    return null;
}

// Savatga mahsulot qo'shish (ID, o'lcham, rang va miqdor bilan)
function addToCart(productId, size, color, quantity) {
    var product = findProduct(productId);
    if (!product) {
        console.error('Product not found:', productId);
        return;
    }

    // Agar size va color berilmagan bo'lsa, birinchisini olamiz
    if (!size && product.sizes && product.sizes.length > 0) size = product.sizes[0];
    if (!color && product.colors && product.colors.length > 0) color = product.colors[0];
    if (!quantity) quantity = 1;

    // Savatda bor-yo'qligini tekshirish (id + size + color bo'yicha)
    var existing = null;
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id == productId && cart[i].size === size && cart[i].color === color) {
            existing = cart[i];
            break;
        }
    }

    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity,
            size: size,
            color: color
        });
    }

    saveCart();
    updateCartUI();
    showNotification('Mahsulot savatga qo\'shildi!');
}

// Savatdan mahsulotni o'chirish (index bo'yicha)
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
    renderCartItems();
}

// Mahsulot miqdorini o'zgartirish (+ yoki -)
function updateQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        removeFromCart(index);
        return;
    }
    saveCart();
    updateCartUI();
    renderCartItems();
}

// Savat ikonasidagi son va jami summani yangilash
function updateCartUI() {
    var count = 0, total = 0;
    for (var i = 0; i < cart.length; i++) {
        count += cart[i].quantity;
        total += cart[i].price * cart[i].quantity;
    }
    var countEl = document.getElementById('cartCount');
    var totalEl = document.getElementById('cartTotal');
    if (countEl) countEl.textContent = count;
    if (totalEl) totalEl.textContent = total.toLocaleString();
}

// Savat oynasidagi mahsulotlar ro'yxatini chizish
function renderCartItems() {
    var div = document.getElementById('cartItems');
    if (!div) return;

    if (cart.length === 0) {
        div.innerHTML = '<p class="empty-cart">Savat bo\'sh</p>';
        return;
    }

    var html = '';
    for (var i = 0; i < cart.length; i++) {
        var item = cart[i];
        html += '<div class="cart-item">';
        html += '<div class="cart-item-img">' + svgIcon(item.name.split(' ')[0], '#ccc') + '</div>';
        html += '<div class="cart-item-info">';
        html += '<h4>' + item.name + '</h4>';
        html += '<small>' + (item.size || '') + ' | ' + (item.color || '') + '</small><br>';
        html += '<span class="cart-item-price">' + item.price.toLocaleString() + ' so\'m</span>';
        html += '<div class="quantity-controls">';
        html += '<button onclick="updateQuantity(' + i + ', -1)">-</button>';
        html += '<span>' + item.quantity + '</span>';
        html += '<button onclick="updateQuantity(' + i + ', 1)">+</button>';
        html += '</div></div>';
        html += '<button class="remove-item" onclick="removeFromCart(' + i + ')">&times;</button>';
        html += '</div>';
    }
    div.innerHTML = html;
}

// Savat oynasini ochish/yopish
function toggleCart() {
    var sb = document.getElementById('cartSidebar');
    var ov = document.getElementById('overlay');
    if (sb) {
        sb.classList.toggle('open');
        if (ov) ov.classList.toggle('active');
        if (sb.classList.contains('open')) renderCartItems();
    }
}

// Buyurtma berish formasini ochish
function showCheckout() {
    if (cart.length === 0) { showNotification('Savat bo\'sh!'); return; }
    document.getElementById('checkoutModal').classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

// Buyurtma berish formasini yopish
function closeCheckout() {
    document.getElementById('checkoutModal').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}

// Muvaffaqiyatli buyurtma oynasini yopish va savatni tozalash
function closeSuccess() {
    document.getElementById('successModal').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
    cart = [];
    saveCart();
    updateCartUI();
    toggleCart();
}

// Barcha ochiq oynalarni yopish (savat, modal, overlay)
function closeAll() {
    var sidebar = document.getElementById('cartSidebar');
    if (sidebar) sidebar.classList.remove('open');
    document.getElementById('checkoutModal').classList.remove('active');
    document.getElementById('successModal').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
    document.getElementById('mobileMenu').classList.remove('open');
}

// Buyurtmani tasdiqlash (forma yuborilganda)
function submitOrder(e) {
    e.preventDefault();
    closeCheckout();
    document.getElementById('successModal').classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

// Xabar bildirishnomasi ko'rsatish (ekranning pastki o'ng burchagi)
function showNotification(message) {
    var n = document.getElementById('notification') || document.createElement('div');
    n.className = 'notification';
    n.textContent = message;
    if (!n.parentNode) document.body.appendChild(n);
    setTimeout(function() { n.classList.add('show'); }, 10);
    setTimeout(function() { n.classList.remove('show'); }, 3000);
}
