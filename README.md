# Paizo Store Pagination Override

A browser extension (Firefox & Chrome compatible) that allows you to customize the number of products displayed per page on the Paizo store (store.paizo.com). Instead of the default 12 products per page, you can set any number between 1 and 100.

## Features

- Override the default pagination limit (12 products) on Paizo store pages
- Easy-to-use popup interface for configuration
- Settings persist across browser sessions
- Intercepts both web requests and JavaScript fetch/XHR calls
- Works on all Paizo store pages (category pages, search results, etc.)

## Installation

### Firefox

1. Clone or download this repository
2. Open Firefox and navigate to `about:debugging`
3. Click "This Firefox" in the left sidebar
4. Click "Load Temporary Add-on..."
5. Navigate to the extension directory and select `manifest.json`
6. The extension should now be loaded and active

### Chrome / Chromium / Edge

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" (toggle in the top-right corner)
4. Click "Load unpacked"
5. Navigate to the extension directory and select it
6. The extension should now be loaded and active

### Generating Icons

The extension includes placeholder icons. To generate proper icons:

1. Open `generate-icons.html` in your browser
2. Click the download buttons for each icon size (16x16, 48x48, 96x96, 128x128)
3. Save the downloaded files to the `icons/` directory, replacing the placeholder files

Alternatively, if you have ImageMagick installed, you can run:
```bash
./generate-icons.sh
```

## Usage

1. Navigate to any page on [store.paizo.com](https://store.paizo.com)
2. Click the extension icon in the browser toolbar
3. Enter your desired number of products per page (1-100)
4. Click "Save"
5. Refresh the page to see the changes take effect

The setting will persist across browser sessions and apply to all Paizo store pages.

## How It Works

The extension uses two methods to intercept and modify pagination requests:

1. **Web Request Interception**: Uses the `webRequest` API to intercept HTTP requests before they're sent to the server, modifying pagination parameters in the URL.

2. **JavaScript Interception**: Injects a content script that intercepts `fetch()` and `XMLHttpRequest` calls made by the page's JavaScript, ensuring client-side API calls also respect your pagination setting.

The extension looks for common pagination parameter names:
- `limit`
- `per_page`
- `page_size`
- `items_per_page`
- `count`

## Project Structure

```
paizo-pagination/
├── manifest.json              # Extension manifest (Manifest V3)
├── background.js             # Service worker for request interception
├── content.js                # Content script for fetch/XHR interception
├── popup/
│   ├── popup.html            # Popup UI
│   ├── popup.js              # Popup logic and storage
│   └── popup.css             # Popup styling
├── icons/
│   ├── icon-16.png           # 16x16 icon
│   ├── icon-48.png           # 48x48 icon
│   ├── icon-96.png           # 96x96 icon
│   ├── icon-128.png          # 128x128 icon
│   └── icon.svg              # SVG source
├── generate-icons.html       # Browser-based icon generator
├── generate-icons.js         # Node.js icon generator script
├── generate-icons.sh         # Shell script for ImageMagick
└── README.md                 # This file
```

## Development

### Permissions

The extension requires the following permissions:
- `webRequest`: To intercept and modify HTTP requests
- `storage`: To persist user preferences
- `tabs`: To detect when Paizo store pages are loaded
- `scripting`: To inject content scripts for fetch/XHR interception

### Testing

**Firefox:**
1. Load the extension using `about:debugging`
2. Navigate to `https://store.paizo.com`
3. Open the browser console (F12) to see any debug messages
4. Test with different pagination values
5. Verify that the correct number of products are displayed

**Chrome/Chromium/Edge:**
1. Load the extension using `chrome://extensions/` (Developer mode)
2. Navigate to `https://store.paizo.com`
3. Open the browser console (F12) to see any debug messages
4. Test with different pagination values
5. Verify that the correct number of products are displayed

### Debugging

- Check the browser console for any error messages
- **Firefox**: Use extension debugging tools in `about:debugging` → "Inspect" button
- **Chrome**: Use extension debugging tools in `chrome://extensions/` → "Service worker" link or "Inspect views: popup"
- The background script logs to the browser console

## Troubleshooting

**Extension not working:**
- Make sure you've saved your preference in the popup
- Refresh the page after changing settings
- **Firefox**: Check that the extension is enabled in `about:addons`
- **Chrome**: Check that the extension is enabled in `chrome://extensions/`

**Wrong number of products displayed:**
- The Paizo store might use different parameter names than expected
- Check the browser console for any errors
- Try different pagination values to see if the pattern changes

**Icons not showing:**
- Generate proper icons using `generate-icons.html`
- Ensure icon files are in the `icons/` directory with correct names

## License

This project is provided as-is for personal use.

## Contributing

Feel free to submit issues or pull requests if you encounter problems or have suggestions for improvement.

