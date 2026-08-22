const http = require('http');
const fs = require('fs');
const path = require('path');

const port = Number(process.argv[2] || 5287);
const root = path.join(__dirname, 'dist');

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};

function send(res, status, body, type = 'text/plain; charset=utf-8') {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || '127.0.0.1'}`);
  const decoded = decodeURIComponent(url.pathname);
  const requested = decoded === '/' ? '/index.html' : decoded;
  const target = path.normalize(path.join(root, requested));

  if (!target.startsWith(root)) {
    send(res, 403, 'Forbidden');
    return;
  }

  fs.readFile(target, (err, data) => {
    if (!err) {
      send(res, 200, data, types[path.extname(target).toLowerCase()] || 'application/octet-stream');
      return;
    }

    fs.readFile(path.join(root, 'index.html'), (fallbackErr, fallback) => {
      if (fallbackErr) {
        send(res, 404, 'Not found');
        return;
      }
      send(res, 200, fallback, types['.html']);
    });
  });
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Le Mystere Vulcain preview: http://127.0.0.1:${port}`);
});
