const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Database file
const DATA_FILE = path.join(__dirname, 'store-data.json');

// Default data
const defaultData = {
    products: [
        {
            id: 1,
            name: "AIRPODS PRO",
            price: 249.99,
            salePrice: 199.99,
            isOnSale: true,
            category: "top-sellers",
            sizes: [],
            soldOutSizes: [],
            options: {
                "Generation": ["Gen 1", "Gen 2", "Gen 3"]
            },
            description: "🚚 Free shipping over £50! ✨ Premium AirPods with noise cancellation. 🔄 30-day returns. 📦 Fast delivery. 🔋 24-hour battery life.",
            images: [
                "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400&h=400&fit=crop",
                "https://images.unsplash.com/photo-1591370874773-670d30a1b15d?w=400&h=400&fit=crop"
            ],
            stock: 20,
            soldOut: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: 2,
            name: "CLASSIC SNEAKERS",
            price: 89.99,
            salePrice: 43.00,
            isOnSale: true,
            category: "top-sellers",
            sizes: ["US 7", "US 8", "US 9", "US 10"],
            soldOutSizes: ["US 10"],
            options: {},
            description: "🚚 Free shipping over £50! ✨ Premium quality sneakers. 🔄 30-day returns. 📦 Fast delivery. 🌟 Limited edition release.",
            images: [
                "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop",
                "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop"
            ],
            stock: 15,
            soldOut: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: 3,
            name: "LIMITED EDITION JACKET",
            price: 189.99,
            salePrice: 129.99,
            isOnSale: true,
            category: "all-items",
            sizes: ["S", "M", "L", "XL"],
            soldOutSizes: ["S", "M"],
            options: {},
            description: "🚚 Free shipping over £50! ✨ Limited edition jacket. 🔄 30-day returns. 📦 Fast delivery. 🎨 Exclusive design.",
            images: [
                "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop"
            ],
            stock: 0,
            soldOut: true,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        }
    ],
    orders: [],
    cart: [],
    contactMessages: [],
    chatBotConfig: {
        enabled: true,
        name: "Kadzz Assistant",
        welcomeMessage: "Hello! I'm your Kadzz Resell assistant. How can I help you today?",
        responses: {
            "shipping": "We offer 3-4 day shipping in the UK and international shipping is available. Free shipping on orders over £100!",
            "returns": "We have a 30-day return policy. Items must be in original condition with all tags attached.",
            "payment": "We accept PayPal, credit/debit cards, and other secure payment methods.",
            "contact": "You can contact us through our contact form or join our Discord server for direct support.",
            "discord": "Join our Discord community: https://discord.gg/GRT6MUT5Pu",
            "tiktok": "Follow us on TikTok: https://www.tiktok.com/@kadzzresells",
            "stock": "Check the product page for current stock levels. Limited quantities available!",
            "order": "You can track your order in your account or contact us for order updates."
        }
    },
    settings: {
        storeName: "Kadzz Resell",
        currency: "GBP",
        shippingCost: 4.99,
        freeShippingThreshold: 100
    },
    lastUpdated: new Date().toISOString()
};

// Load or create data file
function loadData() {
    try {
        if (fs.existsSync(DATA_FILE)) {
            const data = fs.readFileSync(DATA_FILE, 'utf8');
            return JSON.parse(data);
        }
    } catch (error) {
        console.error('Error loading data:', error);
    }

    // Create default data file
    saveData(defaultData);
    return defaultData;
}

// Save data to file
function saveData(data) {
    try {
        data.lastUpdated = new Date().toISOString();
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
        return true;
    } catch (error) {
        console.error('Error saving data:', error);
        return false;
    }
}

// Auto-save interval (every 5 seconds)
setInterval(() => {
    if (global.storeData) {
        saveData(global.storeData);
    }
}, 5000);

// Initialize data
global.storeData = loadData();

// API Routes
app.get('/api/store-data', (req, res) => {
    res.json(global.storeData);
});

app.post('/api/store-data', (req, res) => {
    try {
        global.storeData = req.body;
        saveData(global.storeData);
        res.json({ success: true, message: 'Data saved successfully' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Serve index.html for all other routes
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Access your store at: http://localhost:${PORT}`);
});