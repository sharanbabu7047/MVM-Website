let app = null;
let loadError = null;

try {
  app = require('../server.js');
} catch (err) {
  loadError = err;
  console.error('Failed to load server.js:', err);
}

module.exports = (targetPath) => (req, res) => {
  if (loadError) {
    return res.status(500).json({
      success: false,
      message: `Server startup error: ${loadError.message}`,
    });
  }

  if (!req.url || req.url === '/' || req.url.startsWith('/?')) {
    req.url = targetPath + (req.url && req.url.startsWith('/?') ? req.url.slice(1) : '');
  } else if (!req.url.startsWith('/api')) {
    req.url = '/api' + req.url;
  }

  return app(req, res);
};
