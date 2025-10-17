import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Get the current directory name in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create dist directory if it doesn't exist
const distDir = path.resolve(__dirname, '../dist');
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// Copy manifest.json to dist directory
const manifestSource = path.resolve(__dirname, '../public/manifest.json');
const manifestDest = path.resolve(distDir, 'manifest.json');
fs.copyFileSync(manifestSource, manifestDest);

// Copy icons directory to dist directory
const iconsSourceDir = path.resolve(__dirname, '../public/icons');
const iconsDestDir = path.resolve(distDir, 'icons');
if (fs.existsSync(iconsSourceDir)) {
  if (!fs.existsSync(iconsDestDir)) {
    fs.mkdirSync(iconsDestDir, { recursive: true });
  }
  
  const icons = fs.readdirSync(iconsSourceDir);
  icons.forEach(icon => {
    const sourcePath = path.join(iconsSourceDir, icon);
    const destPath = path.join(iconsDestDir, icon);
    fs.copyFileSync(sourcePath, destPath);
  });
}

console.log('Extension build completed successfully!');
console.log('Extension files are located in the dist directory');