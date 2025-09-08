const WTML = require('../wtml');
const EasyCommands = require('../easy-commands');

// Create an e-commerce site with WTML
const app = new WTML();
const easy = new EasyCommands(app);

// Sample products data
const products = [
    { id: 1, name: 'iPhone 15', price: 999, category: 'Phones', image: 'iphone15.jpg' },
    { id: 2, name: 'MacBook Pro', price: 1999, category: 'Laptops', image: 'macbook.jpg' },
    { id: 3, name: 'iPad Air', price: 599, category: 'Tablets', image: 'ipad.jpg' },
    { id: 4, name: 'AirPods Pro', price: 249, category: 'Audio', image: 'airpods.jpg' },
    { id: 5, name: 'Apple Watch', price: 399, category: 'Wearables', image: 'watch.jpg' },
    { id: 6, name: 'Magic Mouse', price: 79, category: 'Accessories', image: 'mouse.jpg' }
];

// Home Page
app.page('', () => {
    const featuredProducts = products.slice(0, 3);
    const productCards = featuredProducts.map(product => 
        easy.html().card(
            product.name, 
            `$${product.price} - ${product.category}`, 
            'blue'
        )
    ).join('');
    
    return easy.html().page('TechStore - Your Tech Destination', `
        <h1>Welcome to TechStore!</h1>
        <p>Find the latest tech products at amazing prices.</p>
        
        <h2>Featured Products</h2>
        ${productCards}
        
        ${easy.html().button('View All Products', 'green', '/products')}
        ${easy.html().button('Shop by Category', 'blue', '/categories')}
    `);
});

// Products Page
app.page('products', () => {
    const productCards = products.map(product => 
        easy.html().card(
            product.name, 
            `$${product.price} - ${product.category}`, 
            'orange'
        )
    ).join('');
    
    return easy.html().page('All Products', `
        <h2>Our Products</h2>
        <p>Browse our complete collection of tech products.</p>
        
        ${productCards}
        
        <div style="margin-top: 20px;">
            ${easy.html().button('Add to Cart', 'green', '#')}
            ${easy.html().button('View Details', 'blue', '#')}
        </div>
    `);
});

// Categories Page
app.page('categories', () => {
    const categories = ['Phones', 'Laptops', 'Tablets', 'Audio', 'Wearables', 'Accessories'];
    const categoryCards = categories.map(category => 
        easy.html().card(
            category, 
            `Browse ${category.toLowerCase()}`, 
            'purple'
        )
    ).join('');
    
    return easy.html().page('Categories', `
        <h2>Shop by Category</h2>
        <p>Find exactly what you're looking for.</p>
        
        ${categoryCards}
        
        ${easy.html().button('Back to Home', 'blue', '/')}
    `);
});

// Product Details Page
app.page('product/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        return easy.html().page('Product Not Found', `
            <p>Sorry, this product doesn't exist.</p>
            ${easy.html().button('Back to Products', 'blue', '/products')}
        `);
    }
    
    return easy.html().page(product.name, `
        <h2>${product.name}</h2>
        
        ${easy.html().card('Product Details', `
            <strong>Price:</strong> $${product.price}<br>
            <strong>Category:</strong> ${product.category}<br>
            <strong>Product ID:</strong> ${product.id}
        `, 'green')}
        
        <div style="margin-top: 20px;">
            ${easy.html().button('Add to Cart', 'green', '#')}
            ${easy.html().button('Buy Now', 'blue', '#')}
            ${easy.html().button('Back to Products', 'gray', '/products')}
        </div>
    `);
});

// Cart Page
app.page('cart', () => {
    return easy.html().page('Shopping Cart', `
        <h2>Your Cart</h2>
        <p>Review your items before checkout.</p>
        
        ${easy.html().card('Cart Items', 'Your cart is empty. Add some products!', 'orange')}
        
        <div style="margin-top: 20px;">
            ${easy.html().button('Continue Shopping', 'blue', '/products')}
            ${easy.html().button('Checkout', 'green', '/checkout')}
        </div>
    `);
});

// Checkout Page
app.page('checkout', () => {
    const formFields = [
        { name: 'firstName', type: 'text', placeholder: 'First Name' },
        { name: 'lastName', type: 'text', placeholder: 'Last Name' },
        { name: 'email', type: 'email', placeholder: 'Email Address' },
        { name: 'phone', type: 'tel', placeholder: 'Phone Number' },
        { name: 'address', type: 'text', placeholder: 'Street Address' },
        { name: 'city', type: 'text', placeholder: 'City' },
        { name: 'zip', type: 'text', placeholder: 'ZIP Code' }
    ];
    
    return easy.html().page('Checkout', `
        <h2>Complete Your Order</h2>
        <p>Please fill in your shipping information.</p>
        
        ${easy.html().form(formFields, '/order')}
        
        <div style="margin-top: 20px;">
            ${easy.html().button('Back to Cart', 'gray', '/cart')}
        </div>
    `);
});

// Order Confirmation Page
app.page('order', () => {
    return easy.html().page('Order Confirmed!', `
        <h2>Thank You for Your Order!</h2>
        
        ${easy.html().card('Order Details', `
            <strong>Order Number:</strong> #${easy.utils().id()}<br>
            <strong>Status:</strong> Processing<br>
            <strong>Estimated Delivery:</strong> 3-5 business days
        `, 'green')}
        
        <p>We'll send you an email confirmation shortly.</p>
        
        ${easy.html().button('Continue Shopping', 'blue', '/products')}
        ${easy.html().button('Track Order', 'green', '#')}
    `);
});

// About Page
app.page('about', () => {
    return easy.html().page('About TechStore', `
        <h2>About Us</h2>
        
        ${easy.html().card('Our Mission', 'To provide the best tech products at the best prices with excellent customer service.', 'blue')}
        
        ${easy.html().card('Why Choose Us?', `
            ✓ Fast shipping<br>
            ✓ Quality products<br>
            ✓ Great prices<br>
            ✓ Excellent support
        `, 'green')}
        
        ${easy.html().card('Contact Info', `
            📧 Email: info@techstore.com<br>
            📱 Phone: +1 (555) 123-4567<br>
            📍 Address: 123 Tech Street, Silicon Valley
        `, 'orange')}
        
        ${easy.html().button('Back to Home', 'blue', '/')}
    `);
});

// Start the server
app.start();

console.log('🛒 E-commerce Site Started!');
console.log('📱 Visit: http://localhost:3000');
console.log('🛍️ Features: Products, Categories, Cart, Checkout');
