// Simple Node.js script to generate extension icons
// Requires: npm install canvas (or use the HTML generator instead)

const fs = require('fs');
const path = require('path');

// Create a simple base64-encoded PNG icon generator
// Since we can't guarantee canvas is installed, we'll create a fallback

const sizes = [16, 48, 96, 128];

// For now, create a simple script that uses ImageMagick if available
// or provides instructions

const iconScript = `#!/bin/bash
# Icon generation script for Paizo Store Pagination Extension
# Requires ImageMagick (convert command) or use generate-icons.html in a browser

SIZES=(16 48 96 128)
ICON_DIR="icons"

mkdir -p "$ICON_DIR"

for size in "\${SIZES[@]}"; do
  # Create a simple icon using ImageMagick
  if command -v convert &> /dev/null; then
    convert -size ${size}x${size} xc:none \\
      -draw "roundrectangle 0,0,${size},${size},$((${size}/6)),$((${size}/6))" \\
      -fill "#0066cc" \\
      -draw "roundrectangle 0,0,${size},${size},$((${size}/6)),$((${size}/6))" \\
      -pointsize $((${size}/2)) \\
      -fill white \\
      -gravity center \\
      -annotate +0+0 "P" \\
      "$ICON_DIR/icon-${size}.png"
    echo "Created icon-${size}.png"
  else
    echo "ImageMagick not found. Please:"
    echo "  1. Install ImageMagick: brew install imagemagick"
    echo "  2. Or open generate-icons.html in a browser and download the icons"
    exit 1
  fi
done

echo "All icons created successfully!"
`;

fs.writeFileSync('generate-icons.sh', iconScript);
fs.chmodSync('generate-icons.sh', '755');

console.log('Created generate-icons.sh script');
console.log('You can either:');
console.log('  1. Run: ./generate-icons.sh (requires ImageMagick)');
console.log('  2. Open generate-icons.html in a browser and download icons manually');

