# MARKET ET - Test qilish bo'yicha qo'llanma

## Muammo: Admin panelda saqlangan mahsulotlar menyuda ko'rinmayapti

### Yechim:

1. **Admin panelga kiring:**
   - URL: `admin/login.html`
   - Login: `admin`
   - Parol: `admin123`

2. **Yangi mahsulot qo'shing:**
   - "Yangi mahsulot" tugmasini bosing
   - Formani to'ldiring (rasm URL: `https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=500&fit=crop`)
   - "Saqlash" tugmasini bosing
   - **Muhim:** Admin panelda "Mahsulot muvaffaqiyatli saqlandi!" xabarini ko'ring

3. **Menyuda tekshiring:**
   - Yangi brauzer tab oching yoki sahifani yangilang (Ctrl+F5)
   - URL: `products.html`
   - Yangi mahsulot paydo bo'lishi kerak

### Agar ishlamasa:

**A) Brauzerda localStorage ni tozalang:**
```javascript
// Brauzer konsolida (F12) quyidagilarni bajaring:
localStorage.removeItem('productsDB');
location.reload();
```

**B) SQL baza ishlayotganini tekshiring:**
```javascript
// Konsolda:
productsDB.onDBReady(() => {
    console.log('Products:', productsDB.getProducts());
});
```

**C) Ma'lumotlar bazasini qayta yarating:**
```javascript
// Konsolda:
localStorage.clear();
location.reload();
```

### Texnik ma'lumot:
- SQL ma'lumotlar bazasi `localStorage` da `productsDB` kaliti bilan saqlanadi
- Har bir sahifa yuklanganda, u `localStorage` dan DB ni o'qiydi
- Agar sahifa ochilganda DB bo'lmasa, u yangi DB yaratadi
- Admin panelda saqlanganda, DB avtomatik ravishda `localStorage` ga yoziladi

### GitHub Pages uchun:
- Barcha o'zgarishlarni `main` branch ga push qiling
- GitHub Pages sozlamalari: Settings → Pages → Source: `main` branch
- Sayt URL: `https://username.github.io/repository-name/`

### SQL.js haqida:
- Joriy konfiguratsiya: CDN (`https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/`)
- Agar CDN ishlamasa, `js/sql-wasm/` papkasida fayllar bo'lishi kerak
- `sql-wasm.js` fayli mavjud, `sql-wasm.wasm` faylini qo'shish kerak bo'lishi mumkin

### Debug uchun:
```javascript
// products.html sahifasida konsolga yozing:
productsDB.onDBReady(() => {
    const products = productsDB.getProducts();
    console.log('Jami mahsulotlar:', products.length);
    console.table(products.map(p => ({id: p.id, name: p.name, category: p.category})));
});
```
