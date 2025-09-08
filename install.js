const fs = require('fs');
const path = require('path');

// WTML Installation Script
class WTMLInstaller {
    constructor() {
        this.installDir = process.cwd();
    }

    install() {
        console.log('🚀 Installing WTML...');
        
        // Create necessary directories
        this.createDirectories();
        
        // Create example files
        this.createExamples();
        
        // Create configuration files
        this.createConfig();
        
        console.log('✅ WTML installed successfully!');
        console.log('📝 Next steps:');
        console.log('   1. Run: npm install');
        console.log('   2. Run: node demo.js');
        console.log('   3. Open: http://localhost:3001');
    }

    createDirectories() {
        const dirs = ['examples', 'docs', 'templates'];
        
        dirs.forEach(dir => {
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
                console.log(`📁 Created directory: ${dir}`);
            }
        });
    }

    createExamples() {
        // Create basic example
        const basicExample = `const WTML = require('./wtml');
const EasyCommands = require('./easy-commands');

const app = new WTML(3000);
const easy = new EasyCommands(app);

// Home page
app.page('home', () => {
    return easy.html().page('My Website', \`
        <p>Welcome to my WTML website!</p>
        \${easy.html().card('About', 'This is a simple WTML website', 'blue')}
        \${easy.html().button('Learn More', 'green', '/about')}
    \`);
});

// About page
app.page('about', () => {
    return easy.html().page('About Us', \`
        <p>We love WTML!</p>
        \${easy.html().button('Back to Home', 'blue', '/home')}
    \`);
});

app.start();

console.log('🚀 Your website is running on http://localhost:3000');
`;

        fs.writeFileSync('examples/basic-website.js', basicExample);
        console.log('📝 Created: examples/basic-website.js');
    }

    createConfig() {
        // Create .wtmlrc
        const config = {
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
        };

        fs.writeFileSync('.wtmlrc', JSON.stringify(config, null, 2));
        console.log('📝 Created: .wtmlrc');
    }
}

// Run installer
const installer = new WTMLInstaller();
installer.install();
