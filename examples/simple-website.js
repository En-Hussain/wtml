const WTML = require('../wtml');
const EasyCommands = require('../easy-commands');

// Create a simple website with WTML
const app = new WTML();
const easy = new EasyCommands(app);

// Home Page
app.page('', () => {
    return easy.html().page('My Awesome Website', `
        <p>Welcome to my website built with WTML!</p>
        
        ${easy.html().card('About Me', 'I love building websites with WTML because it makes everything so easy!', 'blue')}
        
        ${easy.html().button('View My Work', 'green', '/portfolio')}
        ${easy.html().button('Contact Me', 'blue', '/contact')}
    `);
});

// Portfolio Page
app.page('portfolio', () => {
    const projects = [
        { name: 'E-commerce Site', description: 'Built with WTML in 1 day!', tech: 'WTML, Node.js' },
        { name: 'Blog Platform', description: 'Easy content management', tech: 'WTML, MongoDB' },
        { name: 'Mobile App', description: 'Cross-platform solution', tech: 'WTML, React' }
    ];
    
    const projectCards = projects.map(project => 
        easy.html().card(
            project.name, 
            `${project.description}<br><small>Tech: ${project.tech}</small>`, 
            'green'
        )
    ).join('');
    
    return easy.html().page('My Portfolio', `
        <h2>My Projects</h2>
        ${projectCards}
        
        ${easy.html().button('Back to Home', 'blue', '/')}
    `);
});

// Contact Page
app.page('contact', () => {
    const formFields = [
        { name: 'name', type: 'text', placeholder: 'Your Name' },
        { name: 'email', type: 'email', placeholder: 'Your Email' },
        { name: 'subject', type: 'text', placeholder: 'Subject' },
        { name: 'message', type: 'textarea', placeholder: 'Your Message' }
    ];
    
    return easy.html().page('Contact Me', `
        <h2>Get In Touch</h2>
        <p>I'd love to hear from you!</p>
        
        ${easy.html().form(formFields, '/contact')}
        
        <div style="margin-top: 30px;">
            <h3>Other Ways to Reach Me:</h3>
            <p>📧 Email: hello@mywebsite.com</p>
            <p>📱 Phone: +1 (555) 123-4567</p>
            <p>🐦 Twitter: @mywebsite</p>
        </div>
        
        ${easy.html().button('Back to Home', 'blue', '/')}
    `);
});

// Start the server
app.start();

console.log('🚀 Simple Website Started!');
console.log('📱 Visit: http://localhost:3000');
