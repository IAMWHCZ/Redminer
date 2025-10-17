import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createCanvas } from 'canvas';

// Get the current directory name in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Function to create a simple icon
function createIcon(size) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  
  // Draw background
  ctx.fillStyle = '#FF4136';
  ctx.fillRect(0, 0, size, size);
  
  // Draw white diamond shape in the center
  ctx.fillStyle = 'white';
  const center = size / 2;
  const diamondSize = size * 0.6;
  
  ctx.beginPath();
  ctx.moveTo(center, center - diamondSize / 2);
  ctx.lineTo(center + diamondSize / 2, center);
  ctx.lineTo(center, center + diamondSize / 2);
  ctx.lineTo(center - diamondSize / 2, center);
  ctx.closePath();
  ctx.fill();
  
  return canvas;
}

// Create icons directory if it doesn't exist
const iconsDir = path.resolve(__dirname, '../public/icons');
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

// Generate and save icons
const sizes = [16, 48, 128];
sizes.forEach(size => {
  const canvas = createIcon(size);
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(path.join(iconsDir, `icon${size}.png`), buffer);
  console.log(`Generated icon${size}.png`);
});

console.log('All icons generated successfully!');