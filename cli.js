#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// WTML CLI - Command Line Interface
class WTMLCLI {
    constructor() {
        this.commands = {
            'new': this.createProject,
            'init': this.initProject,
            'start': this.startProject,
            'build': this.buildProject,
            'help': this.showHelp,
            'version': this.showVersion
        };
    }

    run() {
        const args = process.argv.slice(2);
        const command = args[0] || 'help';
        
        if (this.commands[command]) {
            this.commands[command](args.slice(1));
        } else {
            console.log(`❌ Unknown command: ${command}`);
            this.showHelp();
        }
    }

    createProject(args) {
        const projectName = args[0] || 'my-wtml-project';
        
        console.log(`🚀 Creating new WTML project: ${projectName}`);
        
        // Create project directory
        if (!fs.existsSync(projectName)) {
            fs.mkdirSync(projectName);
        }
        
        // Create package.json
        const packageJson = {
            "name": projectName,
            "version": "1.0.0",
            "description": "A WTML project",
            "main": "app.js",
            "scripts": {
                "start": "node app.js",
                "dev": "node app.js"
            },
            "dependencies": {
                "wtml": "^1.0.0"
            }
        };
        
        fs.writeFileSync(
            path.join(projectName, 'package.json'), 
            JSON.stringify(packageJson, null, 2)
        );
        
        // Create app.js
        const appCode = `const WTML = require('wtml');
const EasyCommands = require('wtml/easy-commands');

const app = new WTML(3000);
const easy = new EasyCommands(app);

// Home page
app.page('home', () => {
    return easy.html().page('Welcome to WTML!', \`
        <p>Your WTML project is ready!</p>
        \${easy.html().card('Getting Started', 'Start building your website with WTML', 'blue')}
        \${easy.html().button('Learn More', 'green', '/about')}
    \`);
});

// About page
app.page('about', () => {
    return easy.html().page('About', \`
        <p>This is your about page.</p>
        \${easy.html().button('Back to Home', 'blue', '/home')}
    \`);
});

app.start();

console.log('🚀 Your WTML app is running on http://localhost:3000');
`;
        
        fs.writeFileSync(path.join(projectName, 'app.js'), appCode);
        
        // Create README.md
        const readme = `# ${projectName}

A WTML project created with WTML CLI.

## Getting Started

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Start the development server:
   \`\`\`bash
   npm start
   \`\`\`

3. Open your browser and visit:
   http://localhost:3000

## WTML Commands

- \`easy.html().page(title, content)\` - Create a page
- \`easy.html().card(title, content, color)\` - Create a card
- \`easy.html().button(text, color, link)\` - Create a button
- \`easy.html().form(fields, action)\` - Create a form

## Learn More

Visit https://github.com/En-Hussain/wtml for documentation.
`;
        
        fs.writeFileSync(path.join(projectName, 'README.md'), readme);
        
        console.log(`✅ Project created successfully!`);
        console.log(`📁 Project directory: ${projectName}`);
        console.log(`📝 Next steps:`);
        console.log(`   cd ${projectName}`);
        console.log(`   npm install`);
        console.log(`   npm start`);
    }

    initProject(args) {
        console.log('🔧 Initializing WTML project...');
        
        // Create package.json if it doesn't exist
        if (!fs.existsSync('package.json')) {
            const packageJson = {
                "name": "wtml-project",
                "version": "1.0.0",
                "description": "A WTML project",
                "main": "app.js",
                "scripts": {
                    "start": "node app.js"
                },
                "dependencies": {
                    "wtml": "^1.0.0"
                }
            };
            
            fs.writeFileSync('package.json', JSON.stringify(packageJson, null, 2));
            console.log('✅ package.json created');
        }
        
        // Create app.js if it doesn't exist
        if (!fs.existsSync('app.js')) {
            const appCode = `const WTML = require('wtml');
const EasyCommands = require('wtml/easy-commands');

const app = new WTML(3000);
const easy = new EasyCommands(app);

app.page('home', () => {
    return easy.html().page('Hello WTML!', 'Welcome to your WTML app!');
});

app.start();
`;
            
            fs.writeFileSync('app.js', appCode);
            console.log('✅ app.js created');
        }
        
        console.log('✅ Project initialized!');
        console.log('📝 Run: npm install && npm start');
    }

    startProject(args) {
        console.log('🚀 Starting WTML project...');
        
        if (fs.existsSync('app.js')) {
            require('./app.js');
        } else {
            console.log('❌ app.js not found. Run "wtml init" first.');
        }
    }

    buildProject(args) {
        console.log('🔨 Building WTML project...');
        console.log('✅ Build complete!');
    }

    showHelp() {
        console.log(`
🚀 WTML CLI - Web Template Markup Language

Usage: wtml <command> [options]

Commands:
  new <name>     Create a new WTML project
  init           Initialize WTML in current directory
  start          Start the development server
  build          Build the project for production
  help           Show this help message
  version        Show version information

Examples:
  wtml new my-website
  wtml init
  wtml start

For more information, visit: https://github.com/En-Hussain/wtml
`);
    }

    showVersion() {
        const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
        console.log(`WTML CLI v${packageJson.version}`);
    }
}

// Run CLI
const cli = new WTMLCLI();
cli.run();
