// Default value for products per page
const DEFAULT_PRODUCTS_PER_PAGE = 12;

// DOM elements
const productsPerPageInput = document.getElementById('productsPerPage');
const currentValueSpan = document.getElementById('currentValue');
const saveButton = document.getElementById('saveButton');
const resetButton = document.getElementById('resetButton');
const statusMessage = document.getElementById('statusMessage');

// Load current setting from storage
async function loadSetting() {
  try {
    const result = await chrome.storage.local.get(['productsPerPage']);
    const value = result.productsPerPage || DEFAULT_PRODUCTS_PER_PAGE;
    
    productsPerPageInput.value = value;
    currentValueSpan.textContent = value;
  } catch (error) {
    console.error('Error loading setting:', error);
    showStatus('Error loading setting', 'error');
  }
}

// Save setting to storage
async function saveSetting() {
  const value = parseInt(productsPerPageInput.value, 10);
  
  // Validate input
  if (isNaN(value) || value < 1 || value > 100) {
    showStatus('Please enter a number between 1 and 100', 'error');
    return;
  }
  
  try {
    await chrome.storage.local.set({ productsPerPage: value });
    currentValueSpan.textContent = value;
    showStatus('Setting saved successfully!', 'success');
    
    // Clear status message after 2 seconds
    setTimeout(() => {
      hideStatus();
    }, 2000);
  } catch (error) {
    console.error('Error saving setting:', error);
    showStatus('Error saving setting', 'error');
  }
}

// Reset to default
async function resetToDefault() {
  productsPerPageInput.value = DEFAULT_PRODUCTS_PER_PAGE;
  await saveSetting();
}

// Show status message
function showStatus(message, type = 'success') {
  statusMessage.textContent = message;
  statusMessage.className = `status-message ${type}`;
  statusMessage.classList.remove('hidden');
}

// Hide status message
function hideStatus() {
  statusMessage.classList.add('hidden');
}

// Event listeners
saveButton.addEventListener('click', saveSetting);
resetButton.addEventListener('click', resetToDefault);

// Allow Enter key to save
productsPerPageInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    saveSetting();
  }
});

// Load setting when popup opens
loadSetting();

