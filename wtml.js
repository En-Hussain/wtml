const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const nodemailer = require('nodemailer');
const path = require('path');

// Optional dependencies - only load if available
let twilio, stripe;
try {
    twilio = require('twilio');
} catch (e) {
    console.log('⚠️  Twilio not available - SMS features disabled');
}

try {
    stripe = require('stripe');
} catch (e) {
    console.log('⚠️  Stripe not available - Payment features disabled');
}

class WTML {
    constructor(port = 3000) {
        this.app = express();
        this.app.use(express.json());
        this.app.use(express.static('public'));
        this.port = port;
        this.db = null;
        this.auth = new AuthManager();
        this.email = new EmailManager();
        this.sms = new SMSManager();
        this.pay = new PaymentManager();
        this.files = new FileManager();
        this.analytics = new AnalyticsManager();
        this.pages = new Map();
        this.middleware = [];
    }

    // Easy Page Creation
    page(name, handler) {
        this.pages.set(name, handler);
        return this;
    }

    // Easy Database Operations
    db() {
        return {
            get: async (collection, query = {}) => {
                if (!this.db) throw new Error('Database not connected');
                return await this.db.collection(collection).find(query).toArray();
            },
            save: async (collection, data) => {
                if (!this.db) throw new Error('Database not connected');
                return await this.db.collection(collection).insertOne(data);
            },
            update: async (collection, query, data) => {
                if (!this.db) throw new Error('Database not connected');
                return await this.db.collection(collection).updateOne(query, { $set: data });
            },
            delete: async (collection, query) => {
                if (!this.db) throw new Error('Database not connected');
                return await this.db.collection(collection).deleteOne(query);
            }
        };
    }

    // Easy Authentication
    auth() {
        return this.auth;
    }

    // Easy Email
    email() {
        return this.email;
    }

    // Easy SMS
    sms() {
        return this.sms;
    }

    // Easy Payment
    pay() {
        return this.pay;
    }

    // Easy File Upload
    files() {
        return this.files;
    }

    // Easy Analytics
    analytics() {
        return this.analytics;
    }

    // Start Server
    start() {
        this.setupRoutes();
        this.app.listen(this.port, () => {
            console.log(`🚀 WTML Server running on http://localhost:${this.port}`);
            console.log(`📱 Easy Web Development with WTML!`);
        }).on('error', (err) => {
            if (err.code === 'EADDRINUSE') {
                console.log(`❌ Port ${this.port} is already in use!`);
                console.log(`💡 Try a different port: new WTML(3003)`);
                process.exit(1);
            } else {
                console.log(`❌ Server error:`, err.message);
                process.exit(1);
            }
        });
    }

    // Connect Database
    connectDB(url) {
        mongoose.connect(url);
        this.db = mongoose.connection;
        console.log('✅ Database connected');
    }

    // Setup Routes
    setupRoutes() {
        // Basic welcome route
        this.app.get('/', (req, res) => {
            res.json({
                message: 'Welcome to WTML!',
                version: '1.0.0',
                endpoints: {
                    '/api': 'API endpoints',
                    '/demo': 'Demo page',
                    '/docs': 'Documentation'
                }
            });
        });
        
        this.pages.forEach((handler, name) => {
            this.app.get(`/${name}`, async (req, res) => {
                try {
                    const result = await handler(req, res);
                    if (typeof result === 'string') {
                        res.send(this.generateHTML(result));
                    } else {
                        res.json(result);
                    }
                } catch (error) {
                    res.status(500).json({ error: error.message });
                }
            });
        });

        // API Routes
        this.app.get('/api/:collection', async (req, res) => {
            try {
                const data = await this.db().get(req.params.collection);
                res.json(data);
            } catch (error) {
                res.status(500).json({ error: error.message });
            }
        });

        this.app.post('/api/:collection', async (req, res) => {
            try {
                const result = await this.db().save(req.params.collection, req.body);
                res.json(result);
            } catch (error) {
                res.status(500).json({ error: error.message });
            }
        });
    }

    // Generate HTML
    generateHTML(content) {
        return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>WTML Page</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 20px; background: #f5f5f5; }
        .container { max-width: 1200px; margin: 0 auto; background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .header { background: #007acc; color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
        .content { line-height: 1.6; }
        .button { background: #007acc; color: white; padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer; text-decoration: none; display: inline-block; }
        .button:hover { background: #005a9e; }
        .card { background: white; border: 1px solid #ddd; border-radius: 8px; padding: 20px; margin: 10px 0; }
        .form { background: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0; }
        .input { width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px; margin: 5px 0; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🚀 WTML - Easy Web Development</h1>
        </div>
        <div class="content">
            ${content}
        </div>
    </div>
</body>
</html>`;
    }
}

// Authentication Manager
class AuthManager {
    constructor() {
        this.secret = 'wtml-secret-key';
    }

    async register(email, password) {
        const hashedPassword = await bcrypt.hash(password, 10);
        return { email, password: hashedPassword };
    }

    async login(email, password) {
        // Simplified login - in real app, check against database
        const token = jwt.sign({ email }, this.secret, { expiresIn: '24h' });
        return { token, email };
    }

    require(req, res, next) {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
            return res.status(401).json({ error: 'No token provided' });
        }
        try {
            const decoded = jwt.verify(token, this.secret);
            req.user = decoded;
            next();
        } catch (error) {
            return res.status(401).json({ error: 'Invalid token' });
        }
    }
}

// Email Manager
class EmailManager {
    constructor() {
        this.transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER || 'your-email@gmail.com',
                pass: process.env.EMAIL_PASS || 'your-password'
            }
        });
    }

    async send(to, subject, text) {
        const mailOptions = {
            from: process.env.EMAIL_USER || 'your-email@gmail.com',
            to,
            subject,
            text
        };
        return await this.transporter.sendMail(mailOptions);
    }
}

// SMS Manager
class SMSManager {
    constructor() {
        if (twilio) {
            this.client = twilio(
                process.env.TWILIO_SID || 'AC' + 'your-sid',
                process.env.TWILIO_TOKEN || 'your-token'
            );
        } else {
            this.client = null;
        }
    }

    async send(to, message) {
        if (!this.client) {
            console.log(`📱 SMS (simulated): ${message} to ${to}`);
            return { sid: 'simulated_' + Date.now() };
        }
        return await this.client.messages.create({
            body: message,
            from: process.env.TWILIO_PHONE || '+1234567890',
            to
        });
    }
}

// Payment Manager
class PaymentManager {
    constructor() {
        if (stripe) {
            this.stripe = stripe(process.env.STRIPE_SECRET_KEY || 'your-secret-key');
        } else {
            this.stripe = null;
        }
    }

    async charge(amount, currency, card) {
        if (!this.stripe) {
            console.log(`💳 Payment (simulated): $${amount} ${currency} with card ${card}`);
            return { id: 'simulated_' + Date.now(), status: 'succeeded' };
        }
        const paymentIntent = await this.stripe.paymentIntents.create({
            amount: amount * 100, // Convert to cents
            currency: currency.toLowerCase(),
            payment_method: card
        });
        return paymentIntent;
    }
}

// File Manager
class FileManager {
    constructor() {
        this.storage = multer.diskStorage({
            destination: (req, file, cb) => {
                cb(null, 'uploads/');
            },
            filename: (req, file, cb) => {
                cb(null, Date.now() + '-' + file.originalname);
            }
        });
        this.upload = multer({ storage: this.storage });
    }

    async upload(file) {
        // Simplified file upload
        return { filename: file.originalname, path: 'uploads/' + file.originalname };
    }
}

// Analytics Manager
class AnalyticsManager {
    track(event, data) {
        console.log(`📊 Analytics: ${event}`, data);
        // In real app, send to analytics service
    }
}

module.exports = WTML;
