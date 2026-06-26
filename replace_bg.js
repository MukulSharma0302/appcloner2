const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    if (isDirectory) {
      if (f !== 'node_modules' && f !== '.next' && f !== '.git') {
        walkDir(dirPath, callback);
      }
    } else {
      callback(dirPath);
    }
  });
}

const targetDir = path.join(__dirname, '../src/app');
console.log('Target directory:', targetDir);

walkDir(targetDir, (filePath) => {
  if (filePath.endsWith('.js')) {
    let content = fs.readFileSync(filePath, 'utf8');
    if (content.includes('bg-[#F8FAFC]')) {
      console.log('Updating background in:', filePath);
      let updatedContent = content.replace(/bg-\[#F8FAFC\]/g, 'bg-background');
      fs.writeFileSync(filePath, updatedContent, 'utf8');
    }
  }
});

console.log('Replacement complete.');
