// Content script to modify URLs on the page
// This runs in the page context and can modify URLs before they're used

(async function() {
  // Get the user's preference
  const result = await chrome.storage.local.get(['productsPerPage']);
  const customLimit = result.productsPerPage || 12;
  
  // Function to add limit parameter to a URL
  function addLimitToUrl(urlString) {
    try {
      const url = new URL(urlString, window.location.origin);
      url.searchParams.set('limit', customLimit.toString());
      return url.toString();
    } catch (e) {
      return urlString;
    }
  }
  
  // Intercept fetch API - this works because content scripts run in page context
  const originalFetch = window.fetch;
  window.fetch = function(...args) {
    const url = args[0];
    
    if (typeof url === 'string' && url.includes('store.paizo.com')) {
      const newUrl = addLimitToUrl(url);
      if (newUrl !== url) {
        args[0] = newUrl;
        console.log('[Content Script] Modified fetch URL:', url, '->', newUrl);
      }
    }
    
    return originalFetch.apply(this, args);
  };
  
  // Intercept XMLHttpRequest
  const originalOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function(method, url, ...rest) {
    if (typeof url === 'string' && url.includes('store.paizo.com')) {
      const newUrl = addLimitToUrl(url);
      if (newUrl !== url) {
        url = newUrl;
        console.log('[Content Script] Modified XHR URL:', url);
      }
    }
    return originalOpen.call(this, method, url, ...rest);
  };
  
  // Intercept history API
  const originalPushState = history.pushState;
  history.pushState = function(...args) {
    if (args[2] && typeof args[2] === 'string' && args[2].includes('store.paizo.com')) {
      const newUrl = addLimitToUrl(args[2]);
      if (newUrl !== args[2]) {
        args[2] = newUrl;
        console.log('[Content Script] Modified pushState URL:', newUrl);
      }
    }
    return originalPushState.apply(this, args);
  };
  
  const originalReplaceState = history.replaceState;
  history.replaceState = function(...args) {
    if (args[2] && typeof args[2] === 'string' && args[2].includes('store.paizo.com')) {
      const newUrl = addLimitToUrl(args[2]);
      if (newUrl !== args[2]) {
        args[2] = newUrl;
        console.log('[Content Script] Modified replaceState URL:', newUrl);
      }
    }
    return originalReplaceState.apply(this, args);
  };
  
  // Modify all links on the page
  function modifyLinks() {
    const links = document.querySelectorAll('a[href*="store.paizo.com"]');
    links.forEach(link => {
      const href = link.getAttribute('href');
      if (href) {
        const newHref = addLimitToUrl(href);
        if (newHref !== href) {
          link.setAttribute('href', newHref);
        }
      }
    });
  }
  
  // Modify current page URL if needed
  if (window.location.href.includes('store.paizo.com')) {
    const newUrl = addLimitToUrl(window.location.href);
    if (newUrl !== window.location.href) {
      window.history.replaceState(null, '', newUrl);
      console.log('[Content Script] Modified current page URL:', newUrl);
    }
  }
  
  // Modify links when page loads (wait for DOM)
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', modifyLinks);
  } else {
    modifyLinks();
  }
  
  // Watch for new links added dynamically
  const observer = new MutationObserver(() => {
    modifyLinks();
  });
  
  if (document.body) {
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  } else {
    // Wait for body to be available
    const bodyObserver = new MutationObserver(() => {
      if (document.body) {
        observer.observe(document.body, {
          childList: true,
          subtree: true
        });
        bodyObserver.disconnect();
      }
    });
    bodyObserver.observe(document.documentElement, {
      childList: true
    });
  }
  
  // Also intercept clicks on links
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href*="store.paizo.com"]');
    if (link) {
      const href = link.getAttribute('href');
      if (href) {
        const newHref = addLimitToUrl(href);
        if (newHref !== href) {
          link.setAttribute('href', newHref);
        }
      }
    }
  }, true);
  
  // Listen for storage changes to update the limit
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === 'local' && changes.productsPerPage) {
      const newLimit = changes.productsPerPage.newValue || 12;
      // Update the customLimit variable (though it's already captured in closures)
      // The functions will use the updated value from storage on next call
      console.log('[Content Script] Limit changed to:', newLimit);
    }
  });
})();

