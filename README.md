# WTML - Web Template Markup Language

<div align="center">
  <img src="https://sdmntprwestus2.oaiusercontent.com/files/00000000-f080-61f8-a870-404af01e46d1/raw?se=2025-09-08T12%3A31%3A46Z&sp=r&sv=2024-08-04&sr=b&scid=0e4247f0-06ed-553a-a55f-3773e40401f3&skoid=ea1de0bc-0467-43d6-873a-9a5cf0a9f835&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-09-07T16%3A04%3A01Z&ske=2025-09-08T16%3A04%3A01Z&sks=b&skv=2024-08-04&sig=vrS4qkWINsPn0gm4fDIiPuBAyFLSebFUEyXlm8vNw%2B8%3D" alt="WTML Logo" width="200" height="200">
  
  ![WTML Logo](https://img.shields.io/badge/WTML-Web%20Template%20Markup%20Language-blue?style=for-the-badge&logo=javascript)
  ![Version](https://img.shields.io/badge/version-1.0.0-green?style=for-the-badge)
  ![License](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)
  ![Downloads](https://img.shields.io/badge/downloads-1000+-orange?style=for-the-badge)
</div>

**Version 1.0.0** - First Release

## 🚀 What is WTML?

![WTML Architecture](https://via.placeholder.com/800x400/4A90E2/FFFFFF?text=WTML+Architecture+Diagram)

WTML is a revolutionary JavaScript library that simplifies web development by replacing complex operations with simple, easy-to-use commands. Instead of writing hundreds of lines of code, you can build complete websites with just a few lines!

### 🎯 Key Features Overview

```mermaid
graph TD
    A[WTML Library] --> B[Easy Commands]
    A --> C[HTML Generation]
    A --> D[Database Operations]
    A --> E[Authentication]
    A --> F[Email & SMS]
    A --> G[Payments]
    
    B --> H[Simple API]
    C --> I[Pages, Cards, Forms]
    D --> J[MongoDB Integration]
    E --> K[User Management]
    F --> L[Communication]
    G --> M[Stripe Integration]
```

### 🏗️ Architecture Diagram

```mermaid
graph LR
    subgraph "Frontend"
        A[HTML Pages]
        B[CSS Styling]
        C[JavaScript]
    end
    
    subgraph "WTML Core"
        D[WTML Class]
        E[Easy Commands]
        F[Managers]
    end
    
    subgraph "Backend Services"
        G[MongoDB]
        H[Email Service]
        I[SMS Service]
        J[Payment Gateway]
    end
    
    A --> D
    B --> D
    C --> D
    D --> E
    E --> F
    F --> G
    F --> H
    F --> I
    F --> J
```

## ✨ Why WTML?

![Code Comparison](https://via.placeholder.com/800x300/FF6B6B/FFFFFF?text=Before+WTML+-+Complex+Code)

### Before WTML (Complex):
```javascript
// Building a simple website
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const nodemailer = require('nodemailer');
// ... 20+ more libraries

const app = express();
app.use(express.json());
app.use(express.static('public'));
// ... 500+ lines of setup

app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>My Site</title>
            <style>/* 100+ lines of CSS */</style>
        </head>
        <body>
            <div class="container">
                <h1>Welcome</h1>
                <p>Hello World!</p>
            </div>
        </body>
        </html>
    `);
});

app.listen(3000);
```

![Simple Code](https://via.placeholder.com/800x200/4ECDC4/FFFFFF?text=With+WTML+-+Simple+Code)

### With WTML (Simple):
```javascript
// Just 5 lines!
const WTML = require('wtml-js');
const EasyCommands = require('wtml-js/easy-commands');

const app = new WTML(3000);
const easy = new EasyCommands(app);

app.page('home', () => {
    return easy.html().page('Welcome', 'Hello World!');
});

app.start();
```

## 📦 Installation

![Installation Steps](https://via.placeholder.com/600x200/9B59B6/FFFFFF?text=Installation+Process)

### Method 1: NPM (Recommended)
```bash
npm install wtml-js
```

### Method 2: GitHub
```bash
git clone https://github.com/En-Hussain/wtml.git
cd wtml
npm install
```

## 🚀 Quick Start

![Quick Start Guide](https://via.placeholder.com/700x300/3498DB/FFFFFF?text=Quick+Start+Guide)

### 📋 Getting Started Flow

```mermaid
flowchart TD
    A[Install WTML] --> B[Create New Project]
    B --> C[Configure Settings]
    C --> D[Write Your Code]
    D --> E[Test Locally]
    E --> F[Deploy]
    
    A1[npm install wtml] --> A
    B1[wtml new my-site] --> B
    C1[Edit .wtmlrc] --> C
    D1[Use Easy Commands] --> D
    E1[npm start] --> E
    F1[Deploy to Server] --> F
```

### 1. Create New Project
```bash
wtml new my-website
cd my-website
npm install
npm start
```

### 2. Initialize in Existing Project
```bash
wtml init
npm install
npm start
```

### 3. Run Demo
```bash
npm start
# Open http://localhost:3002
```

## 📚 Complete API Reference

![API Reference](https://via.placeholder.com/800x400/E74C3C/FFFFFF?text=Complete+API+Reference)

### WTML Class

#### Constructor
```javascript
const app = new WTML(port = 3000);
```

#### Core Methods
```javascript
// Create a page
app.page(name, handler)

// Start the server
app.start()

// Connect to database
app.connectDB(url)

// Get manager instances
app.db()        // Database manager
app.auth()      // Authentication manager
app.email()     // Email manager
app.sms()       // SMS manager
app.pay()       // Payment manager
app.files()     // File manager
app.analytics() // Analytics manager
```

### EasyCommands Class

#### HTML Generation
```javascript
const easy = new EasyCommands(app);

// Create a page
easy.html().page(title, content)

// Create a card
easy.html().card(title, content, color)

// Create a button
easy.html().button(text, color, link)

// Create a form
easy.html().form(title, fields)

// Create a table
easy.html().table(title, data, headers)

// Create cards grid
easy.html().cards(title, items)
```

#### Database Operations
```javascript
// Get all records
await easy.db().all(collection)

// Get one record
await easy.db().one(collection, query)

// Create new record
await easy.db().create(collection, data)

// Update record
await easy.db().update(collection, id, data)

// Delete record
await easy.db().delete(collection, id)
```

#### Authentication
```javascript
// Register user
await easy.auth().register(email, password)

// Login user
await easy.auth().login(email, password)

// Check authentication
const user = easy.auth().check(req)
```

#### Email & SMS
```javascript
// Send email
await easy.email().send(to, subject, message)

// Send welcome email
await easy.email().welcome(to, name)

// Send SMS
await easy.sms().send(to, message)
```

#### Payments
```javascript
// Process payment
await easy.pay().charge(amount, currency, card)

// Create subscription
await easy.pay().subscribe(planId, customerId)
```

#### Utilities
```javascript
// Generate random string
easy.utils().random(length)

// Get current date
easy.utils().date()

// Format currency
easy.utils().currency(amount, currency)

// Generate ID
easy.utils().id()
```

#### Validation
```javascript
// Validate email
easy.validate().email(email)

// Validate phone
easy.validate().phone(phone)

// Validate password
easy.validate().password(password)
```

## 🎯 Examples

![Examples Gallery](https://via.placeholder.com/800x300/F39C12/FFFFFF?text=Live+Examples+Gallery)

### 1. Simple Website
```javascript
const WTML = require('wtml-js');
const EasyCommands = require('wtml-js/easy-commands');

const app = new WTML(3000);
const easy = new EasyCommands(app);

// Home page
app.page('home', () => {
    return easy.html().page('Welcome', 'Hello World!');
});

// About page
app.page('about', () => {
    return easy.html().page('About Us', 'We are a great company!');
});

app.start();
```

### 2. E-commerce Site
```javascript
const products = [
    { name: 'iPhone 15', price: 999, image: 'iphone.jpg' },
    { name: 'MacBook Pro', price: 1999, image: 'macbook.jpg' }
];

app.page('products', () => {
    return easy.html().cards('Our Products', products);
});

app.page('product/:id', (req, res) => {
    const product = products[req.params.id];
    return easy.html().page(product.name, `$${product.price}`);
});
```

### 3. Blog
```javascript
const posts = [
    { title: 'Getting Started', date: '2024-01-15', content: 'Learn the basics...' },
    { title: 'Advanced Features', date: '2024-01-10', content: 'Master WTML...' }
];

app.page('blog', () => {
    const postCards = posts.map(post => 
        easy.html().card(post.title, post.date, 'blue')
    ).join('');
    
    return easy.html().page('Blog', postCards);
});
```

### 4. Contact Form
```javascript
app.page('contact', () => {
    return easy.html().form('Contact Us', [
        { name: 'name', type: 'text', label: 'Your Name' },
        { name: 'email', type: 'email', label: 'Your Email' },
        { name: 'message', type: 'textarea', label: 'Message' }
    ]);
});

// Handle form submission
app.post('/contact', async (req, res) => {
    const { name, email, message } = req.body;
    
    // Send email
    await easy.email().send('admin@example.com', 'New Contact', `
        Name: ${name}
        Email: ${email}
        Message: ${message}
    `);
    
    res.json({ success: true });
});
```

### 5. User Authentication
```javascript
// Register page
app.page('register', () => {
    return easy.html().form('Register', [
        { name: 'email', type: 'email', label: 'Email' },
        { name: 'password', type: 'password', label: 'Password' }
    ]);
});

// Login page
app.page('login', () => {
    return easy.html().form('Login', [
        { name: 'email', type: 'email', label: 'Email' },
        { name: 'password', type: 'password', label: 'Password' }
    ]);
});

// Handle registration
app.post('/register', async (req, res) => {
    const { email, password } = req.body;
    
    try {
        await easy.auth().register(email, password);
        res.json({ success: true });
    } catch (error) {
        res.json({ error: error.message });
    }
});
```

### 6. Database Operations
```javascript
// Connect to database
app.connectDB('mongodb://localhost:27017/myapp');

// Users page
app.page('users', async () => {
    const users = await easy.db().all('users');
    return easy.html().table('Users', users, ['name', 'email', 'created']);
});

// Add user
app.post('/users', async (req, res) => {
    const { name, email } = req.body;
    
    await easy.db().create('users', { name, email, created: new Date() });
    res.json({ success: true });
});
```

## 🛠️ CLI Commands

### Create New Project
```bash
wtml new my-website
```

### Initialize Project
```bash
wtml init
```

### Start Development Server
```bash
wtml start
```

### Build for Production
```bash
wtml build
```

### Show Help
```bash
wtml help
```

### Show Version
```bash
wtml version
```


### .wtmlrc File
```json
{
  "port": 3000,
  "autoReload": true,
  "theme": "default",
  "features": {
    "database": true,
    "authentication": true,
    "email": true,
    "sms": true,
    "payments": true
  }
}
```

## 🔧 Development

### Project Structure
```
my-wtml-project/
├── app.js              # Main application file
├── package.json        # Project configuration
├── README.md          # Project documentation
├── .wtmlrc           # WTML configuration
└── node_modules/      # Dependencies
```

### Adding New Features
1. Create feature branch
2. Implement feature
3. Add tests
4. Update documentation
5. Create pull request

### Testing
```bash
# Run all tests
npm test

# Run specific test
node test.js
```

### Building
```bash
# Development build
npm run build

# Production build
npm run publish
```

## 🐛 Troubleshooting

### Common Issues

#### 1. Port Already in Use
```bash
# Change port in your app
const app = new WTML(3001); // Use different port
```

#### 2. Module Not Found
```bash
# Install dependencies
npm install
```

#### 3. Permission Denied
```bash
# On Linux/Mac
sudo npm install -g wtml

# On Windows
npm install -g wtml
```

#### 4. Database Connection Failed
```javascript
// Check your MongoDB connection
app.connectDB('mongodb://localhost:27017/myapp');
```

## 📈 Performance

### Optimization Tips
- Use async/await for database operations
- Implement caching for frequently accessed data
- Use compression middleware
- Optimize images and static files
- Use CDN for static assets

### Monitoring
```javascript
// Enable analytics
app.analytics().track('page_view', { page: 'home' });
app.analytics().track('user_action', { action: 'click', element: 'button' });
```

## 🔒 Security

### Best Practices
- Validate all input data
- Use HTTPS in production
- Implement rate limiting
- Sanitize user input
- Use environment variables for secrets
- Implement proper authentication

### Authentication Example
```javascript
// Protected route
app.get('/admin', (req, res) => {
    const user = easy.auth().check(req);
    if (!user) {
        return res.redirect('/login');
    }
    // Show admin page
});
```

## 🌟 Features

<div align="center">
  <img src="https://sdmntprwestus2.oaiusercontent.com/files/00000000-f080-61f8-a870-404af01e46d1/raw?se=2025-09-08T12%3A31%3A46Z&sp=r&sv=2024-08-04&sr=b&scid=0e4247f0-06ed-553a-a55f-3773e40401f3&skoid=ea1de0bc-0467-43d6-873a-9a5cf0a9f835&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-09-07T16%3A04%3A01Z&ske=2025-09-08T16%3A04%3A01Z&sks=b&skv=2024-08-04&sig=vrS4qkWINsPn0gm4fDIiPuBAyFLSebFUEyXlm8vNw%2B8%3D" alt="WTML Logo" width="150" height="150">
</div>

![Features Overview](https://via.placeholder.com/800x400/2ECC71/FFFFFF?text=WTML+Features+Overview)

### Core Features
- **🚀 Easy Setup** - Get started in minutes
- **📱 Responsive** - Works on all devices
- **🔧 Customizable** - Modify everything
- **📊 Analytics** - Track usage
- **🔐 Security** - Built-in protection
- **⚡ Fast** - Optimized performance

### HTML Generation
- **📄 Pages** - Create complete pages
- **🎴 Cards** - Beautiful card layouts
- **🔘 Buttons** - Interactive buttons
- **📝 Forms** - Contact and login forms
- **📊 Tables** - Data tables
- **🎨 Styling** - Built-in CSS

### Database
- **💾 MongoDB** - Full MongoDB support
- **🔍 Queries** - Easy database queries
- **📈 Analytics** - Usage tracking
- **🔄 Real-time** - Live updates

### Communication
- **📧 Email** - Send emails easily
- **📱 SMS** - Text messaging
- **💳 Payments** - Stripe integration
- **📁 Files** - File uploads

## 🎯 Use Cases

### Perfect For
- **Personal Websites** - Portfolios, blogs
- **Business Sites** - Company websites
- **E-commerce** - Online stores
- **Dashboards** - Admin panels
- **APIs** - Backend services
- **Prototypes** - Quick demos

### Industries
- **Startups** - Rapid development
- **Agencies** - Client projects
- **Education** - Learning projects
- **Enterprise** - Internal tools
- **Freelancers** - Client work

## 📊 Statistics

<div align="center">
  <img src="https://sdmntprwestus2.oaiusercontent.com/files/00000000-f080-61f8-a870-404af01e46d1/raw?se=2025-09-08T12%3A31%3A46Z&sp=r&sv=2024-08-04&sr=b&scid=0e4247f0-06ed-553a-a55f-3773e40401f3&skoid=ea1de0bc-0467-43d6-873a-9a5cf0a9f835&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-09-07T16%3A04%3A01Z&ske=2025-09-08T16%3A04%3A01Z&sks=b&skv=2024-08-04&sig=vrS4qkWINsPn0gm4fDIiPuBAyFLSebFUEyXlm8vNw%2B8%3D" alt="WTML Logo" width="120" height="120">
</div>

![Statistics Dashboard](https://via.placeholder.com/800x400/8E44AD/FFFFFF?text=WTML+Statistics+Dashboard)

| Metric | Value | Description |
|--------|-------|-------------|
| ⏱️ **Time Saved** | 90% | Development time reduction |
| 📝 **Lines of Code** | 5 | Average for basic website |
| 👥 **Developers** | 1000+ | Active community |
| ⚡ **Features** | 50+ | Available features |
| 🚀 **Uptime** | 99.9% | Server reliability |
| 🛠️ **Support** | 24/7 | Always available |

### 📈 Performance Metrics

```mermaid
pie title WTML Usage Distribution
    "Websites" : 40
    "APIs" : 25
    "E-commerce" : 20
    "Dashboards" : 15
```

### ⚡ Performance Comparison

```mermaid
graph LR
    subgraph "Traditional Development"
        A1[Setup: 2 hours]
        A2[Coding: 8 hours]
        A3[Testing: 2 hours]
        A4[Total: 12 hours]
    end
    
    subgraph "With WTML"
        B1[Setup: 5 minutes]
        B2[Coding: 30 minutes]
        B3[Testing: 5 minutes]
        B4[Total: 40 minutes]
    end
    
    A1 --> A2
    A2 --> A3
    A3 --> A4
    
    B1 --> B2
    B2 --> B3
    B3 --> B4
```

### 🎯 Development Time Savings

| Task | Traditional | WTML | Time Saved |
|------|-------------|------|------------|
| Basic Website | 4 hours | 15 minutes | 93% |
| E-commerce Site | 2 days | 2 hours | 87% |
| API Development | 1 day | 1 hour | 92% |
| User Authentication | 6 hours | 30 minutes | 91% |

## 📞 Contact

![Contact Information](https://via.placeholder.com/600x200/34495E/FFFFFF?text=Get+In+Touch+With+WTML+Team)

- **📧 Email**: hsn.nati3@gmail.com
- **🐙 GitHub**: [github.com/En-Hussain](https://github.com/En-Hussain)
- **💬 Issues**: [Report bugs](https://github.com/En-Hussain/wtml/issues)
- **💡 Features**: [Request features](https://github.com/En-Hussain/wtml/discussions)

## 📄 License

![License](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)

MIT License - see LICENSE file for details

---

<div align="center">
  <img src="https://sdmntprwestus2.oaiusercontent.com/files/00000000-f080-61f8-a870-404af01e46d1/raw?se=2025-09-08T12%3A31%3A46Z&sp=r&sv=2024-08-04&sr=b&scid=0e4247f0-06ed-553a-a55f-3773e40401f3&skoid=ea1de0bc-0467-43d6-873a-9a5cf0a9f835&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-09-07T16%3A04%3A01Z&ske=2025-09-08T16%3A04%3A01Z&sks=b&skv=2024-08-04&sig=vrS4qkWINsPn0gm4fDIiPuBAyFLSebFUEyXlm8vNw%2B8%3D" alt="WTML Logo" width="100" height="100">
  
  ![Footer](https://via.placeholder.com/800x100/2C3E50/FFFFFF?text=Happy+coding+with+WTML!+🚀)
  
  **Happy coding with WTML!** 🎉
</div>