// Default value for products per page
const DEFAULT_PRODUCTS_PER_PAGE = 12;

// Cache for user preference
let productsPerPage = DEFAULT_PRODUCTS_PER_PAGE;

// Load setting from storage
async function loadSetting() {
  try {
    const result = await chrome.storage.local.get(['productsPerPage']);
    productsPerPage = result.productsPerPage || DEFAULT_PRODUCTS_PER_PAGE;
  } catch (error) {
    console.error('Error loading setting:', error);
    productsPerPage = DEFAULT_PRODUCTS_PER_PAGE;
  }
}

// Listen for storage changes to update the cached value
chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === 'local' && changes.productsPerPage) {
    productsPerPage = changes.productsPerPage.newValue || DEFAULT_PRODUCTS_PER_PAGE;
  }
});

// Intercept web requests to modify pagination parameters
// Simple approach: always add/update limit parameter on all Paizo store URLs
chrome.webRequest.onBeforeRequest.addListener(
  function (details) {
    // Only process requests to Paizo store
    if (!details.url.includes('store.paizo.com')) {
      return {};
    }

    try {
      const url = new URL(details.url);

      // Always set the limit parameter to our custom value
      // This will override any existing limit parameter or add it if it doesn't exist
      url.searchParams.set('limit', productsPerPage.toString());

      const modifiedUrl = url.toString();

      // If URL was modified, redirect the request
      if (modifiedUrl !== details.url) {
        console.log('Modifying URL:', details.url, '->', modifiedUrl);
        return { redirectUrl: modifiedUrl };
      }
    } catch (error) {
      console.error('Error modifying request:', error);
    }

    return {};
  },
  {
    urls: ['https://store.paizo.com/*'],
    types: ['main_frame', 'sub_frame', 'xmlhttprequest', 'other']
  },
  ['blocking']
);

// Note: fetch/XHR interception is now handled by content.js
// which runs in the page context and can properly intercept these calls

// Load setting on startup
loadSetting();

