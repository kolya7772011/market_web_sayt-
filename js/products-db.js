// products-db.js - SQL database handler using sql.js (SQLite in browser)
// Config from .env
const DB_CONFIG = {
    storageKey: 'productsDB', // DB_STORAGE_KEY from .env
    cdnUrl: 'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/',
    localPath: 'js/sql-wasm/'
};

const productsDB = (() => {
    let db = null;
    let initialized = false;
    let initPromise = null;
    let SQL = null;
    let readyCallbacks = [];

    // Initial product data with working Unsplash image URLs
    const initialProducts = [
        { 
            id: 1, 
            name: "Klassik Ko'ylak", 
            category: "clothing", 
            brand: "Nike", 
            price: 450000, 
            oldPrice: 550000, 
            image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop", 
            description: "Yuqori sifatli paxtadan tikilgan klassik ko'ylak", 
            material: "Paxta", 
            fit: "Regular Fit", 
            sku: "NK-CL-001", 
            rating: 4.5, 
            reviews: 128, 
            sizes: ["S","M","L","XL"], 
            colors: ["Oq","Qora","Ko'k"] 
        },
        { 
            id: 2, 
            name: "Sport Krossovkalar", 
            category: "shoes", 
            brand: "Adidas", 
            price: 800000, 
            oldPrice: 950000, 
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop", 
            description: "Eng so'nggi texnologiyalar bilan ishlab chiqilgan sport krossovkalar", 
            material: "Sintetik", 
            fit: "Regular Fit", 
            sku: "AD-SH-002", 
            rating: 4.8, 
            reviews: 256, 
            sizes: ["40","41","42","43","44"], 
            colors: ["Qora","Oq"] 
        },
        { 
            id: 3, 
            name: "Klassik Kostyum", 
            category: "clothing", 
            brand: "Hugo Boss", 
            price: 2500000, 
            oldPrice: 3000000, 
            image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=500&fit=crop", 
            description: "Ish uchun ideal klassik kostyum", 
            material: "Jun/Paxta", 
            fit: "Slim Fit", 
            sku: "HB-CL-003", 
            rating: 4.7, 
            reviews: 89, 
            sizes: ["M","L","XL"], 
            colors: ["Qora","To'q ko'k"] 
        },
        { 
            id: 4, 
            name: "Kishi Sumkasi", 
            category: "accessories", 
            brand: "Gucci", 
            price: 3200000, 
            oldPrice: 3800000, 
            image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=500&fit=crop", 
            description: "Zamonaviy va o'lchamli kishi sumkasi", 
            material: "Charm", 
            fit: "Regular Fit", 
            sku: "GC-AC-004", 
            rating: 4.6, 
            reviews: 67, 
            sizes: [], 
            colors: ["Jigarrang","Qora"] 
        },
        { 
            id: 5, 
            name: "Sport Shorts", 
            category: "clothing", 
            brand: "Puma", 
            price: 250000, 
            oldPrice: 300000, 
            image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=500&fit=crop", 
            description: "Sport bilan shug'ullanayotganlar uchun qulay shorts", 
            material: "Sintetik/Paxta", 
            fit: "Regular Fit", 
            sku: "PM-CL-005", 
            rating: 4.3, 
            reviews: 145, 
            sizes: ["S","M","L","XL"], 
            colors: ["Qora","Kulrang"] 
        },
        { 
            id: 6, 
            name: "Tennis Poyabzali", 
            category: "shoes", 
            brand: "Nike", 
            price: 1200000, 
            oldPrice: 1400000, 
            image: "https://images.unsplash.com/photo-1606107557195-0f0654e20314?w=400&h=500&fit=crop", 
            description: "Tennis o'yinchilari uchun maxsus poyabzal", 
            material: "Sintetik", 
            fit: "Regular Fit", 
            sku: "NK-SH-006", 
            rating: 4.9, 
            reviews: 312, 
            sizes: ["40","41","42","43","44","45"], 
            colors: ["Oq","Qora"] 
        },
        { 
            id: 7, 
            name: "Kishi Soati", 
            category: "accessories", 
            brand: "Rolex", 
            price: 15000000, 
            oldPrice: 18000000, 
            image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=500&fit=crop", 
            description: "Yuqori sinf vakillari uchun hashamatli soat", 
            material: "Metall/Charm", 
            fit: "Regular Fit", 
            sku: "RL-AC-007", 
            rating: 4.9, 
            reviews: 45, 
            sizes: [], 
            colors: ["Kumush","Oltin"] 
        },
        { 
            id: 8, 
            name: "Hoodie", 
            category: "clothing", 
            brand: "Champion", 
            price: 550000, 
            oldPrice: 650000, 
            image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop", 
            description: "Kasual kiyinish uchun qulay va issiq hoodie", 
            material: "Jun/Paxta", 
            fit: "Oversize", 
            sku: "CH-CL-008", 
            rating: 4.4, 
            reviews: 198, 
            sizes: ["M","L","XL"], 
            colors: ["Qora","Kulrang","Ko'k"] 
        }
    ];

    // Callback when DB is ready
    const onDBReady = (callback) => {
        if (initialized) {
            callback();
        } else {
            readyCallbacks.push(callback);
        }
    };

    // Notify all waiting callbacks
    const notifyReady = () => {
        initialized = true;
        readyCallbacks.forEach(cb => cb());
        readyCallbacks = [];
    };

    // Initialize database
    const init = async () => {
        if (initPromise) return initPromise;
        
        initPromise = new Promise(async (resolve, reject) => {
            try {
                // Load sql.js if not already loaded
                if (typeof window.initSqlJs === 'undefined') {
                    await new Promise((resolveScript, rejectScript) => {
                        const script = document.createElement('script');
                        script.src = DB_CONFIG.cdnUrl + 'sql-wasm.js';
                        script.onload = resolveScript;
                        script.onerror = () => {
                            // Fallback to local
                            const localScript = document.createElement('script');
                            localScript.src = DB_CONFIG.localPath + 'sql-wasm.js';
                            localScript.onload = resolveScript;
                            localScript.onerror = rejectScript;
                            document.head.appendChild(localScript);
                        };
                        document.head.appendChild(script);
                    });
                }
                
                // Initialize sql.js
                SQL = await window.initSqlJs({
                    locateFile: file => DB_CONFIG.cdnUrl + file
                });
                
                // Load DB from localStorage or create new
                const savedDB = localStorage.getItem(DB_CONFIG.storageKey);
                if (savedDB) {
                    try {
                        const buffer = new Uint8Array(JSON.parse(savedDB)).buffer;
                        db = new SQL.Database(new Uint8Array(buffer));
                        // Verify table exists
                        db.exec('SELECT 1 FROM products LIMIT 1');
                    } catch (e) {
                        console.log('DB corrupted, creating new...');
                        db = new SQL.Database();
                        createTable();
                        insertInitialData();
                    }
                } else {
                    db = new SQL.Database();
                    createTable();
                    insertInitialData();
                }
                
                console.log('SQL Database initialized successfully');
                notifyReady();
                resolve();
            } catch (err) {
                console.error('DB init error:', err);
                reject(err);
            }
        });
        
        return initPromise;
    };

    // Create products table
    const createTable = () => {
        db.run(`
            CREATE TABLE IF NOT EXISTS products (
                id INTEGER PRIMARY KEY,
                name TEXT NOT NULL,
                category TEXT NOT NULL,
                brand TEXT NOT NULL,
                price REAL NOT NULL,
                oldPrice REAL,
                description TEXT,
                material TEXT,
                fit TEXT,
                sku TEXT,
                image TEXT,
                rating REAL DEFAULT 0,
                reviews INTEGER DEFAULT 0,
                sizes TEXT,
                colors TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);
    };

    // Insert initial data
    const insertInitialData = () => {
        const stmt = db.prepare(`
            INSERT INTO products (id, name, category, brand, price, oldPrice, description, material, fit, sku, image, rating, reviews, sizes, colors)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);
        
        initialProducts.forEach(p => {
            stmt.run([
                p.id,
                p.name,
                p.category,
                p.brand,
                p.price,
                p.oldPrice || null,
                p.description,
                p.material,
                p.fit,
                p.sku,
                p.image,
                p.rating,
                p.reviews,
                JSON.stringify(p.sizes),
                JSON.stringify(p.colors)
            ]);
        });
        
        stmt.free();
        saveToLocalStorage();
    };

    // Save DB to localStorage
    const saveToLocalStorage = () => {
        const data = db.export();
        const buffer = Array.from(data);
        localStorage.setItem(DB_CONFIG.storageKey, JSON.stringify(buffer));
    };

    // Get all products
    const getProducts = () => {
        if (!db) return [];
        
        const result = db.exec(`
            SELECT id, name, category, brand, price, oldPrice, description, material, fit, sku, image, rating, reviews, sizes, colors
            FROM products
            ORDER BY id DESC
        `);
        
        if (!result.length) return [];
        
        return result[0].values.map(row => ({
            id: row[0],
            name: row[1],
            category: row[2],
            brand: row[3],
            price: row[4],
            oldPrice: row[5],
            description: row[6],
            material: row[7],
            fit: row[8],
            sku: row[9],
            image: row[10],
            rating: row[11],
            reviews: row[12],
            sizes: row[13] ? JSON.parse(row[13]) : [],
            colors: row[14] ? JSON.parse(row[14]) : []
        }));
    };

    // Get product by ID
    const getProductById = (id) => {
        if (!db) return null;
        
        const result = db.exec(`
            SELECT id, name, category, brand, price, oldPrice, description, material, fit, sku, image, rating, reviews, sizes, colors
            FROM products
            WHERE id = ?
        `, [id]);
        
        if (!result.length || !result[0].values.length) return null;
        
        const row = result[0].values[0];
        return {
            id: row[0],
            name: row[1],
            category: row[2],
            brand: row[3],
            price: row[4],
            oldPrice: row[5],
            description: row[6],
            material: row[7],
            fit: row[8],
            sku: row[9],
            image: row[10],
            rating: row[11],
            reviews: row[12],
            sizes: row[13] ? JSON.parse(row[13]) : [],
            colors: row[14] ? JSON.parse(row[14]) : []
        };
    };

    // Save product (new or update)
    const saveProduct = (product) => {
        if (!db) {
            console.error('DB not initialized');
            return;
        }
        
        try {
            if (product.id) {
                // Update existing
                db.run(`
                    UPDATE products SET
                        name = ?,
                        category = ?,
                        brand = ?,
                        price = ?,
                        oldPrice = ?,
                        description = ?,
                        material = ?,
                        fit = ?,
                        sku = ?,
                        image = ?
                    WHERE id = ?
                `, [
                    product.name,
                    product.category,
                    product.brand,
                    product.price,
                    product.oldPrice || null,
                    product.description,
                    product.material,
                    product.fit,
                    product.sku,
                    product.image,
                    product.id
                ]);
        } else {
            // Insert new - get next ID
            const result = db.exec('SELECT COALESCE(MAX(id), 0) + 1 as newId FROM products');
            const newId = result[0].values[0][0];
            
            db.run(`
                INSERT INTO products (id, name, category, brand, price, oldPrice, description, material, fit, sku, image, sizes, colors)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `, [
                newId,
                product.name,
                product.category,
                product.brand,
                product.price,
                product.oldPrice || null,
                product.description,
                product.material,
                product.fit,
                product.sku,
                product.image,
                JSON.stringify(product.sizes || []),
                JSON.stringify(product.colors || [])
            ]);
            
            // Update rating and reviews separately if needed
            db.run(`UPDATE products SET rating = 0, reviews = 0 WHERE id = ?`, [newId]);
        }
            
            saveToLocalStorage();
            console.log('Product saved successfully to SQL database');
        } catch (err) {
            console.error('Error saving product:', err);
        }
    };

    // Delete product
    const deleteProduct = (id) => {
        if (!db) return;
        db.run('DELETE FROM products WHERE id = ?', [id]);
        saveToLocalStorage();
    };

    // Auto-initialize
    init();

    return {
        getProducts,
        getProductById,
        saveProduct,
        deleteProduct,
        onDBReady
    };
})();
