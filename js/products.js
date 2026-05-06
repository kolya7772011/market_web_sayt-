// MEN STYLE - Mahsulotlar ma'lumotlari (Barcha mahsulotlar ro'yxati)
const products = [
    {
        id: 1,
        name: "Sport futbolka",
        category: "clothing",
        price: 70000,
        oldPrice: 90000,
        image: "", // URL kiritish uchun
        sizes: ["S", "M", "L", "XL"],
        colors: [
            { name: "Qora", hex: "#000000", stock: { S: 5, M: 12, L: 8, XL: 3 } },
            { name: "Oq", hex: "#FFFFFF", stock: { S: 3, M: 10, L: 6, XL: 4 } },
            { name: "Ko'k", hex: "#1A3C8F", stock: { S: 0, M: 7, L: 5, XL: 2 } }
        ],
        desc: "Kundalik sport va yurish uchun qulay futbolka. 95% paxta, 5% elastan.",
        material: "95% Paxta, 5% Elastan",
        fit: "Regular Fit",
        brand: "MEN STYLE Basic",
        sku: "MNS-001",
        rating: 4.8,
        reviews: 127,
        featured: true,
        images: ["Qora", "Oq", "Ko'k"]
    },
    {
        id: 2,
        name: "Klassik ko'ylak",
        category: "clothing",
        price: 180000,
        oldPrice: 220000,
        sizes: ["M", "L", "XL", "XXL"],
        colors: [
            { name: "Oq", hex: "#FFFFFF", stock: { M: 8, L: 10, XL: 5, XXL: 2 } },
            { name: "Ko'k", hex: "#1A3C8F", stock: { M: 6, L: 8, XL: 4, XXL: 1 } }
        ],
        desc: "Ish va tantanali marosimlar uchun klassik kesimli ko'ylak.",
        material: "100% Paxta (Popelin)",
        fit: "Slim Fit",
        brand: "MEN STYLE Classic",
        sku: "MNS-002",
        rating: 4.9,
        reviews: 89,
        featured: true,
        images: ["Oq", "Ko'k"]
    },
    {
        id: 3,
        name: "Jinsi shim",
        category: "clothing",
        price: 320000,
        oldPrice: 380000,
        sizes: ["44", "46", "48", "50", "52"],
        colors: [
            { name: "Ko'k", hex: "#2C3E50", stock: { 44: 3, 46: 8, 48: 12, 50: 6, 52: 2 } },
            { name: "Qora", hex: "#000000", stock: { 44: 5, 46: 10, 48: 15, 50: 8, 52: 3 } }
        ],
        desc: "Sifatli denimdan tayyorlangan, har qanday kiyim bilan mos keladi.",
        material: "100% Denim (premium)",
        fit: "Regular Fit",
        brand: "MEN STYLE Denim",
        sku: "MNS-003",
        rating: 4.7,
        reviews: 156,
        featured: true,
        images: ["Ko'k", "Qora"]
    },
    {
        id: 4,
        name: "Tolstovka Hoodie",
        category: "clothing",
        price: 250000,
        oldPrice: 300000,
        sizes: ["M", "L", "XL", "XXL"],
        colors: [
            { name: "Qora", hex: "#000000", stock: { M: 10, L: 15, XL: 8, XXL: 4 } },
            { name: "Kulrang", hex: "#808080", stock: { M: 7, L: 12, XL: 6, XXL: 3 } }
        ],
        desc: "Qishki sovuq kunlar uchun issiq va qulay tolstovka.",
        material: "80% Paxta, 20% Polyester",
        fit: "Oversize",
        brand: "MEN STYLE Winter",
        sku: "MNS-004",
        rating: 4.6,
        reviews: 98,
        featured: false,
        images: ["Qora", "Kulrang"]
    },
    {
        id: 5,
        name: "Klassik kostyum",
        category: "clothing",
        price: 850000,
        oldPrice: 990000,
        sizes: ["M", "L", "XL"],
        colors: [
            { name: "Qora", hex: "#000000", stock: { M: 4, L: 6, XL: 3 } }
        ],
        desc: "To'y va ish uchun zamonaviy kesimli klassik kostyum.",
        material: "100% Jun (Wool blend)",
        fit: "Slim Fit",
        brand: "MEN STYLE Premium",
        sku: "MNS-005",
        rating: 4.9,
        reviews: 67,
        featured: false,
        images: ["Qora"]
    },
    {
        id: 6,
        name: "Sport krossovka",
        category: "shoes",
        price: 380000,
        oldPrice: 450000,
        image: "", // URL kiritish uchun
        sizes: ["39", "40", "41", "42", "43", "44"],
        colors: [
            { name: "Qora", hex: "#000000", stock: { 39: 3, 40: 8, 41: 12, 42: 10, 43: 5, 44: 2 } },
            { name: "Oq", hex: "#FFFFFF", stock: { 39: 2, 40: 6, 41: 8, 42: 7, 43: 3, 44: 1 } }
        ],
        desc: "Sport va kundalik yurish uchun qulay krossovka.",
        material: "Sintetik + Mesh",
        fit: "Standart",
        brand: "MEN STYLE Sport",
        sku: "MNS-006",
        rating: 4.8,
        reviews: 203,
        featured: true,
        images: ["Qora", "Oq"]
    },
    {
        id: 7,
        name: "Klassik kamar",
        category: "accessories",
        price: 120000,
        oldPrice: 150000,
        sizes: ["M", "L"],
        colors: [
            { name: "Qora", hex: "#000000", stock: { M: 15, L: 12 } },
            { name: "Jigarrang", hex: "#8B4513", stock: { M: 10, L: 8 } }
        ],
        desc: "Sifatli teridan tayyorlangan, uzun umrli kamar.",
        material: "Haqiqiy teri",
        fit: "Standart",
        brand: "MEN STYLE Leather",
        sku: "MNS-007",
        rating: 4.7,
        reviews: 45,
        featured: false,
        images: ["Qora", "Jigarrang"]
    },
    {
        id: 8,
        name: "Erkaklar soati",
        category: "accessories",
        price: 350000,
        oldPrice: 420000,
        image: "", // URL kiritish uchun
        sizes: ["Standart"],
        colors: [
            { name: "Qora", hex: "#000000", stock: { Standart: 8 } },
            { name: "Kumush", hex: "#C0C0C0", stock: { Standart: 6 } }
        ],
        desc: "Zamonaviy dizaynli, suv o'tkazmaydigan soat.",
        material: "Zanglamaydigan po'lat",
        fit: "Standart",
        brand: "MEN STYLE Time",
        sku: "MNS-008",
        rating: 4.9,
        reviews: 112,
        featured: false,
        images: ["Qora", "Kumush"]
    },
    {
        id: 9,
        name: "Yozgi kepka",
        category: "accessories",
        price: 90000,
        oldPrice: 120000,
        sizes: ["M", "L"],
        colors: [
            { name: "Qora", hex: "#000000", stock: { M: 20, L: 15 } },
            { name: "Ko'k", hex: "#1A3C8F", stock: { M: 12, L: 10 } }
        ],
        desc: "Yozgi quyoshdan himoya qiluvchi zamonaviy kepka.",
        material: "100% Paxta",
        fit: "Adjustable",
        brand: "MEN STYLE Summer",
        sku: "MNS-009",
        rating: 4.5,
        reviews: 34,
        featured: false,
        images: ["Qora", "Ko'k"]
    }
];

// Mahsulot kartasini HTML ko'rinishda chizish (rasm, narx, reyting bilan)
function renderProductCard(p) {
    var stars = '';
    for (var i = 1; i <= 5; i++) {
        stars += i <= Math.round(p.rating) ? '★' : '☆';
    }
    var sizesHtml = '';
    for (var i = 0; i < p.sizes.length; i++) { sizesHtml += '<span class="size-tag">' + p.sizes[i] + '</span>'; }
    var colorsHtml = '';
    for (var i = 0; i < p.colors.length; i++) { colorsHtml += '<span class="color-tag" style="background:' + p.colors[i].hex + ';color:' + (p.colors[i].hex === '#FFFFFF' ? '#333' : '#fff') + '">' + p.colors[i].name + '</span>'; }

    var badge = '';
    if (p.oldPrice > p.price) {
        var discount = Math.round((1 - p.price / p.oldPrice) * 100);
        badge = '<div class="product-badge">-' + discount + '%</div>';
    }

    return '<div class="product-card" onclick="openProductDetail(' + p.id + ')">' +
        '<div class="product-image">' +
            svgIcon(p.name.split(' ')[0], p.colors[0].hex) +
            badge +
        '</div>' +
        '<div class="product-info">' +
            '<h3>' + p.name + '</h3>' +
            '<p class="product-desc">' + p.desc + '</p>' +
            '<div class="product-sizes">' + sizesHtml + '</div>' +
            '<div class="product-colors">' + colorsHtml + '</div>' +
            '<div class="product-footer">' +
                '<div>' +
                    (p.oldPrice > p.price ? '<span class="price-old">' + p.oldPrice.toLocaleString() + ' so\'m</span><br>' : '') +
                    '<span class="price">' + p.price.toLocaleString() + ' so\'m</span>' +
                '</div>' +
                '<button class="btn btn-secondary" onclick="event.stopPropagation(); addToCart(' + p.id + ')">Savatga</button>' +
            '</div>' +
        '</div>' +
    '</div>';
}

// Berilgan kategoriyaga ko'ra mahsulotlarni sahifaga chizish
function renderProducts(category) {
    var grid = document.getElementById('productGrid');
    if (!grid) return;
    var filtered = category === 'all' ? products : products.filter(function(p) { return p.category === category; });
    var html = '';
    for (var i = 0; i < filtered.length; i++) {
        html += renderProductCard(filtered[i]);
    }
    grid.innerHTML = html;
}

// Kategoriya filter tugmalarini boshqarish va mahsulotlarni filtrlash
function filterProducts(category) {
    renderProducts(category);
    var btns = document.querySelectorAll('.filter-btn');
    for (var i = 0; i < btns.length; i++) { btns[i].classList.remove('active'); }
    if (category === 'all') btns[0].classList.add('active');
    else if (category === 'clothing') btns[1].classList.add('active');
    else if (category === 'shoes') btns[2].classList.add('active');
    else if (category === 'accessories') btns[3].classList.add('active');
}

// URL manzilidan kategoriya parametrini olish (masalan: ?cat=clothing)
function getCategoryFromURL() {
    var params = new URLSearchParams(window.location.search);
    return params.get('cat') || 'all';
}

// Mahsulot ustiga bosilganda uning detal sahifasini ochish
function openProductDetail(id) {
    window.location.href = 'product-detail.html?id=' + id;
}

// Mahsulot rasmi uchun SVG icon yaratish (fon rangi bilan)
function svgIcon(name, bg) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"><rect fill="' + bg + '" width="300" height="400"/><text x="150" y="200" font-family="Arial" font-size="20" fill="' + (bg === '#FFFFFF' || bg === '#C0C0C0' || bg === '#808080' ? '#333' : '#fff') + '" text-anchor="middle" dominant-baseline="middle">' + name + '</text></svg>';
}
