(function () {
  'use strict';

  var isLocal = window.location && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
  window.SKY888_CONFIG = {
    apiBaseUrl: isLocal ? 'http://localhost:3000' : 'https://api.example.test'
  };
})();
