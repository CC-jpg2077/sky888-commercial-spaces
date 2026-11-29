(function () {
  'use strict';

  function url(path) {
    if (typeof path !== 'string' || !path.startsWith('/')) {
      throw new Error('API path must be root-relative.');
    }
    const base = window.SKY888_CONFIG && window.SKY888_CONFIG.apiBaseUrl;
    if (!base) throw new Error('API base URL is not configured.');
    return new URL(path, base.endsWith('/') ? base : base + '/').toString();
  }

  window.SkyApi = { url };
})();
