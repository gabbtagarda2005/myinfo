// Location Verification Check Script
// This script should be included in all pages to check if user has verified their location

(function() {
  'use strict';

  // Check if location is verified
  function checkLocationVerification() {
    const verified = localStorage.getItem('locationVerified');
    const verificationTime = localStorage.getItem('verificationTime');
    const currentPage = window.location.pathname.split('/').pop();

    // Don't redirect if already on verify page
    if (currentPage === 'verify.html' || currentPage === 'verify') {
      return;
    }

    // Check if verified
    if (verified !== 'true') {
      // Not verified, redirect to verification page
      window.location.href = 'verify.html';
      return;
    }

    // Check if verification is still valid (24 hours)
    if (verificationTime) {
      const timeDiff = Date.now() - parseInt(verificationTime);
      const hoursDiff = timeDiff / (1000 * 60 * 60);
      
      // If verification expired (more than 24 hours), redirect to verify page
      if (hoursDiff >= 24) {
        localStorage.removeItem('locationVerified');
        localStorage.removeItem('verificationTime');
        window.location.href = 'verify.html';
        return;
      }
    } else {
      // No verification time, redirect to verify
      window.location.href = 'verify.html';
      return;
    }
  }

  // Run check when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', checkLocationVerification);
  } else {
    checkLocationVerification();
  }
})();
