
const fs = require('fs');
const path = require('path');

const projectDirectory = __dirname;
const buildDirectory = path.join(projectDirectory, 'dist');

// Remove previous build
if (fs.existsSync(buildDirectory)) {
    fs.rmSync(buildDirectory, {
        recursive: true,
        force: true
    });
}

// Create build directory
fs.mkdirSync(buildDirectory, { recursive: true });

// Copy application file
fs.copyFileSync(
    path.join(projectDirectory, 'app.js'),
    path.join(buildDirectory, 'app.js')
);

// Read project configuration
const project = require('./package.json');

// Create production configuration
const productionConfig = {
    name: project.name,
    version: project.version,
    description: project.description,
    main: 'app.js',
    scripts: {
        start: 'node app.js'
    }
};

// Generate production package.json
fs.writeFileSync(
    path.join(buildDirectory, 'package.json'),
    JSON.stringify(productionConfig, null, 2)
);

console.log('BUILD PROCESS COMPLETED');
console.log('Application is ready for packaging!');
