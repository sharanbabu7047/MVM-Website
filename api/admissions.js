const app = require('../server.js');

module.exports = (req, res) => {
  if (!req.url || req.url === '/' || req.url.startsWith('/?')) {
    req.url = '/api/admissions' + (req.url && req.url.startsWith('/?') ? req.url.slice(1) : '');
  } else if (!req.url.startsWith('/api')) {
    req.url = '/api' + req.url;
  }
  return app(req, res);
};
