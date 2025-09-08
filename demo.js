const WTML = require('./wtml');
const EasyCommands = require('./easy-commands');

// Create WTML instance on port 3001
const app = new WTML(3002);
const easy = new EasyCommands(app);

// Connect to database (optional)
// app.connectDB('mongodb://localhost:27017/wtml-demo');

// Example 1: Simple Home Page
app.page('home', () => {
    return easy.html().page('Welcome to WTML!', `
        <p>WTML makes web development super easy!</p>
        <p>Instead of writing complex code, just use simple commands.</p>
        
        ${easy.html().card('What is WTML?', 'WTML is a library that simplifies web development by providing easy-to-use commands for complex operations.', 'green')}
        
        ${easy.html().card('Why use WTML?', 'Save time, reduce complexity, and build websites faster than ever before!', 'blue')}
        
        ${easy.html().button('Get Started', 'green', '/products')}
        ${easy.html().button('Learn More', 'blue', '/about')}
    `);
});

// Example 2: Products Page
app.page('products', async () => {
    // Simulate database data
    const products = [
        { name: 'iPhone 15', price: 999, category: 'Phones' },
        { name: 'MacBook Pro', price: 1999, category: 'Laptops' },
        { name: 'iPad Air', price: 599, category: 'Tablets' }
    ];
    
    const productCards = products.map(product => 
        easy.html().card(
            product.name, 
            `$${product.price} - ${product.category}`, 
            'orange'
        )
    ).join('');
    
    return easy.html().page('Our Products', `
        <p>Check out our amazing products:</p>
        ${productCards}
        
        ${easy.html().button('Add to Cart', 'green', '#')}
        ${easy.html().button('View Details', 'blue', '#')}
    `);
});

// Example 3: Contact Form
app.page('contact', () => {
    const formFields = [
        { name: 'name', type: 'text', placeholder: 'Your Name' },
        { name: 'email', type: 'email', placeholder: 'Your Email' },
        { name: 'message', type: 'textarea', placeholder: 'Your Message' }
    ];
    
    return easy.html().page('Contact Us', `
        <p>Get in touch with us:</p>
        ${easy.html().form(formFields, '/contact')}
        
        <div style="margin-top: 20px;">
            <h3>Or contact us directly:</h3>
            <p>📧 Email: info@wtml.com</p>
            <p>📱 Phone: +1 (555) 123-4567</p>
            <p>📍 Address: 123 WTML Street, Web City</p>
        </div>
    `);
});

// Example 4: User Dashboard
app.page('dashboard', async (req, res) => {
    // Check if user is logged in
    if (!easy.auth().check(req)) {
        return easy.html().page('Login Required', `
            <p>Please log in to access your dashboard.</p>
            ${easy.html().button('Login', 'blue', '/login')}
        `);
    }
    
    const user = easy.auth().user(req);
    
    return easy.html().page('Dashboard', `
        <h2>Welcome back, ${user.email}!</h2>
        
        ${easy.html().card('Your Stats', 'You have 5 projects and 12 tasks completed.', 'green')}
        
        ${easy.html().card('Recent Activity', 'Last login: Today at 2:30 PM', 'blue')}
        
        ${easy.html().card('Notifications', 'You have 3 new messages', 'orange')}
        
        <div style="margin-top: 20px;">
            ${easy.html().button('New Project', 'green', '#')}
            ${easy.html().button('Settings', 'blue', '#')}
            ${easy.html().button('Logout', 'red', '/logout')}
        </div>
    `);
});

// Example 5: API Endpoint
app.page('api', async (req, res) => {
    // This would normally be handled by the API routes
    return {
        message: 'WTML API is working!',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    };
});

// Example 6: Blog Page
app.page('blog', () => {
    const posts = [
        { title: 'Getting Started with WTML', date: '2024-01-15', author: 'WTML Team' },
        { title: 'Advanced WTML Features', date: '2024-01-10', author: 'WTML Team' },
        { title: 'WTML Best Practices', date: '2024-01-05', author: 'WTML Team' }
    ];
    
    const postCards = posts.map(post => 
        easy.html().card(
            post.title, 
            `By ${post.author} on ${post.date}`, 
            'purple'
        )
    ).join('');
    
    return easy.html().page('Blog', `
        <h2>Latest Posts</h2>
        ${postCards}
        
        ${easy.html().button('Subscribe', 'green', '#')}
        ${easy.html().button('RSS Feed', 'blue', '#')}
    `);
});

// Example 7: E-commerce Page
app.page('shop', () => {
    const products = [
        { name: 'T-Shirt', price: 19.99, image: 'tshirt.jpg' },
        { name: 'Jeans', price: 49.99, image: 'jeans.jpg' },
        { name: 'Sneakers', price: 79.99, image: 'sneakers.jpg' }
    ];
    
    const productTable = easy.html().table(products, ['name', 'price']);
    
    return easy.html().page('Shop', `
        <h2>Our Store</h2>
        ${productTable}
        
        <div style="margin-top: 20px;">
            ${easy.html().button('Add to Cart', 'green', '#')}
            ${easy.html().button('Checkout', 'blue', '#')}
        </div>
    `);
});

// Example 8: Admin Panel
app.page('admin', () => {
    return easy.html().page('Admin Panel', `
        <h2>Admin Dashboard</h2>
        
        ${easy.html().card('Users', 'Total: 1,234 | Active: 1,100', 'green')}
        ${easy.html().card('Orders', 'Total: 567 | Pending: 23', 'blue')}
        ${easy.html().card('Revenue', '$12,345 | This Month', 'orange')}
        
        <div style="margin-top: 20px;">
            ${easy.html().button('Manage Users', 'green', '#')}
            ${easy.html().button('View Orders', 'blue', '#')}
            ${easy.html().button('Analytics', 'purple', '#')}
        </div>
    `);
});

// Start the server
app.start();

console.log('🚀 WTML Demo Server Started!');
console.log('📱 Open your browser and visit:');
console.log('   http://localhost:3001/home');
console.log('   http://localhost:3001/products');
console.log('   http://localhost:3001/contact');
console.log('   http://localhost:3001/blog');
console.log('   http://localhost:3001/shop');
console.log('   http://localhost:3001/admin');
console.log('   http://localhost:3001/api');
