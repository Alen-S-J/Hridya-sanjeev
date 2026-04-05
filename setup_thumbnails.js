const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'Thumbnails');
const destDir = path.join(__dirname, 'portfolio', 'public', 'thumbnails');
const jsonFile = path.join(__dirname, 'work_from_instgram.json');
const destJsonFile = path.join(__dirname, 'portfolio', 'public', 'instagram-works-metadata.json');

// create dest dir if not exists
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

// read json data
const rawData = fs.readFileSync(jsonFile, 'utf8');
const data = JSON.parse(rawData);

// copy json to public folder
fs.writeFileSync(destJsonFile, rawData);
console.log('Copied instagram-works-metadata.json');

// process images
const files = fs.readdirSync(srcDir);

let matchedCount = 0;
let notFoundCount = 0;

for (const item of data) {
  const shortCode = item.shortCode;
  if (!shortCode) continue;

  const matchedFile = files.find(f => f.includes(shortCode));
  if (matchedFile) {
    const ext = path.extname(matchedFile);
    const srcPath = path.join(srcDir, matchedFile);
    const destPath = path.join(destDir, `${shortCode}${ext}`);
    
    fs.copyFileSync(srcPath, destPath);
    matchedCount++;
  } else {
    console.log(`No image found for shortCode: ${shortCode}`);
    notFoundCount++;
  }
}

console.log(`Matched and copied ${matchedCount} images. ${notFoundCount} not found.`);
