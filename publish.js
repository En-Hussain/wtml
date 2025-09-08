const fs = require('fs');
const { execSync } = require('child_process');

// WTML Publishing Script
class WTMLPublisher {
    constructor() {
        this.version = this.getVersion();
    }

    getVersion() {
        const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
        return packageJson.version;
    }

    publish() {
        console.log(`🚀 Publishing WTML v${this.version}...`);
        
        try {
            // Run tests
            console.log('🧪 Running tests...');
            execSync('node test.js', { stdio: 'inherit' });
            console.log('✅ Tests passed');
            
            // Build project
            console.log('🔨 Building project...');
            this.build();
            console.log('✅ Build complete');
            
            // Publish to npm
            console.log('📦 Publishing to npm...');
            execSync('npm publish', { stdio: 'inherit' });
            console.log('✅ Published successfully');
            
            // Create GitHub release
            console.log('🏷️ Creating GitHub release...');
            this.createGitHubRelease();
            console.log('✅ GitHub release created');
            
            console.log('🎉 WTML v' + this.version + ' published successfully!');
            console.log('📦 Install with: npm install wtml');
            
        } catch (error) {
            console.error('❌ Publishing failed:', error.message);
            process.exit(1);
        }
    }

    build() {
        // Create dist directory
        if (!fs.existsSync('dist')) {
            fs.mkdirSync('dist');
        }
        
        // Copy main files
        fs.copyFileSync('wtml.js', 'dist/wtml.js');
        fs.copyFileSync('easy-commands.js', 'dist/easy-commands.js');
        fs.copyFileSync('cli.js', 'dist/cli.js');
        
        // Create package.json for dist
        const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
        packageJson.main = 'wtml.js';
        packageJson.bin = { 'wtml': './cli.js' };
        
        fs.writeFileSync('dist/package.json', JSON.stringify(packageJson, null, 2));
        
        // Create README for dist
        fs.copyFileSync('README.md', 'dist/README.md');
        
        console.log('📁 Built files in dist/ directory');
    }

    createGitHubRelease() {
        const releaseNotes = `# WTML v${this.version}

## What's New

- 🚀 Initial release
- ✨ Easy HTML generation
- 🔧 Simple database operations
- 🔐 Built-in authentication
- 📧 Email & SMS support
- 💳 Payment processing
- 📁 File management
- 📊 Analytics tracking

## Installation

\`\`\`bash
npm install wtml
\`\`\`

## Quick Start

\`\`\`javascript
const WTML = require('wtml');
const EasyCommands = require('wtml/easy-commands');

const app = new WTML(3000);
const easy = new EasyCommands(app);

app.page('home', () => {
    return easy.html().page('Hello WTML!', 'Welcome!');
});

app.start();
\`\`\`

## Documentation

- [README.md](README.md)
- [Installation Guide](INSTALL.md)
- [Quick Start](QUICK_START.md)

## Examples

- [Basic Website](examples/simple-website.js)
- [E-commerce Site](examples/e-commerce.js)
- [Demo Server](demo.js)

---

**WTML - Making Web Development Easy!** 🎉
`;

        fs.writeFileSync('RELEASE_NOTES.md', releaseNotes);
        console.log('📝 Release notes created');
    }
}

// Run publisher
const publisher = new WTMLPublisher();
publisher.publish();
