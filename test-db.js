// Test script to verify SQL DB is working
// Run this in browser console on both admin/products.html and products.html

console.log('=== SQL Database Test ===');

// Check if productsDB is available
if (typeof productsDB === 'undefined') {
    console.error('productsDB not loaded!');
} else {
    console.log('productsDB loaded successfully');
    
    productsDB.onDBReady(() => {
        console.log('DB is ready');
        
        // Get all products
        const products = productsDB.getProducts();
        console.log('Total products:', products.length);
        console.log('Products:', products);
        
        // Check localStorage
        const savedDB = localStorage.getItem('productsDB');
        console.log('localStorage has productsDB:', !!savedDB);
        if (savedDB) {
            console.log('localStorage productsDB length:', JSON.parse(savedDB).length);
        }
        
        // Test save
        if (products.length > 0) {
            console.log('First product:', products[0].name, 'ID:', products[0].id);
        }
    });
}

// Also check from admin panel
function testSave() {
    const testProduct = {
        name: "Test Product " + Date.now(),
        category: "clothing",
        brand: "TestBrand",
        price: 100000,
        oldPrice: 120000,
        description: "Test description",
        material: "Test material",
        fit: "Regular Fit",
        sku: "TEST-001",
        image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=500&fit=crop"
    };
    
    console.log('Saving test product...');
    productsDB.saveProduct(testProduct);
    
    setTimeout(() => {
        const products = productsDB.getProducts();
        console.log('After save, total products:', products.length);
        const saved = products.find(p => p.name === testProduct.name);
        if (saved) {
            console.log('Test product saved successfully! ID:', saved.id);
        } else {
            console.error('Test product NOT saved!');
        }
    }, 500);
}
