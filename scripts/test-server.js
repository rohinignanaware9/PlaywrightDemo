const http = require('http');
const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  if (req.url === '/' || req.url === '/index.html') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
      <!doctype html>
      <html>
        <body>
          <form id="loginForm">
            <input id="username" />
            <input id="password" />
            <button id="loginButton" type="button" onclick="window.location.href='/dashboard/'">Login</button>
          </form>
        </body>
      </html>
    `);
    return;
  }

  if (req.url === '/dashboard/' ) {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<html><body><h1>Dashboard</h1></body></html>');
    return;
  }

  res.writeHead(404);
  res.end('Not found');
});

server.listen(port, () => {
  console.log(`Test server listening on http://localhost:${port}`);
});

// Graceful shutdown
process.on('SIGINT', () => server.close(() => process.exit(0)));
process.on('SIGTERM', () => server.close(() => process.exit(0)));
