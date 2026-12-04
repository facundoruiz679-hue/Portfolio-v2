const fs = require('fs');
const path = require('path');

const srcFiles = ['index.html'];
const srcDirs = ['css', 'img', 'js'];
const destDir = path.join(__dirname, 'www');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

for (const file of srcFiles) {
  if (fs.existsSync(file)) {
    fs.copyFileSync(file, path.join(destDir, file));
  }
}

for (const dir of srcDirs) {
  if (fs.existsSync(dir)) {
    fs.cpSync(dir, path.join(destDir, dir), { recursive: true, force: true });
  }
}

console.log('Archivos copiados a www/ correctamente.');
