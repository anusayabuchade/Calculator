
const fs = require('fs');
const path = require('path');

const sourceDir = path.join(__dirname, '../src');
const buildDir = path.join(__dirname, '../dist');

// Create dist folder if it does not exist
if (!fs.existsSync(buildDir)) {
    fs.mkdirSync(buildDir);
}

// Copy HTML, CSS and JavaScript files
const files = ['index.html', 'style.css', 'calculator.js'];

files.forEach((file) => {
    fs.copyFileSync(
        path.join(sourceDir, file),
        path.join(buildDir, file)
    );
});

console.log('Build completed successfully!');
