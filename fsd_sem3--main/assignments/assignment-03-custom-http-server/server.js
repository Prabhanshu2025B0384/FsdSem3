const http = require('http');

const PORT = process.env.PORT || 3000;
const HOST = 'localhost';

const aboutPage = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>About - Node.js HTTP Server</title>
  <style>
    body {
      font-family: 'Segoe UI', Arial, sans-serif;
      max-width: 680px;
      margin: 56px auto;
      padding: 20px;
      background: #f3f6f4;
      color: #1b2421;
      line-height: 1.6;
    }
    .card {
      background: #ffffff;
      padding: 28px;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
    }
    h1 { color: #0f766e; margin-top: 0; }
    code {
      background: #e2e8e6;
      padding: 2px 6px;
      border-radius: 4px;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>About This HTTP Server</h1>
    <p>Built with Node.js's built-in <code>http.createServer()</code> using custom headers and status codes.</p>
    <ul>
      <li><code>GET /</code> — Plain text greeting</li>
      <li><code>GET /about</code> — HTML page with custom headers</li>
      <li><code>GET /info</code> — JSON server and request metadata</li>
    </ul>
  </div>
</body>
</html>`;

const server = http.createServer((req, res) => {
  const { method, url, headers } = req;
  const pathname = url.split('?')[0];

  res.setHeader('X-Server-Name', 'Static-Header-Server/1.0');
  res.setHeader('X-Powered-By', 'Node.js HTTP Module');

  if (method === 'GET' && pathname === '/') {
    res.writeHead(200, {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=60'
    });
    res.end('Hello! Available routes: GET /, GET /about, GET /info');
    return;
  }

  if (method === 'GET' && pathname === '/about') {
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'X-Page-Type': 'HTML'
    });
    res.end(aboutPage);
    return;
  }

  if (method === 'GET' && pathname === '/info') {
    const info = {
      status: 200,
      server: {
        nodeVersion: process.version,
        platform: process.platform,
        port: Number(PORT),
        uptimeSeconds: Number(process.uptime().toFixed(2)),
        timestamp: new Date().toISOString()
      },
      request: {
        method,
        url,
        host: headers.host || null,
        userAgent: headers['user-agent'] || null
      }
    };

    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    });
    res.end(JSON.stringify(info, null, 2));
    return;
  }

  res.writeHead(404, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-cache'
  });
  res.end(
    JSON.stringify(
      {
        status: 404,
        error: 'Not Found',
        message: `Route ${method} ${pathname} not found.`
      },
      null,
      2
    )
  );
});

server.listen(PORT, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
