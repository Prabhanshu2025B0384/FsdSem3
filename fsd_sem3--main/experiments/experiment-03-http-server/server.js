const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'no-cache',
    'X-App-Name': 'Basic-Node-HTTP-Server'
  });

  res.end('Hello World');
});

server.listen(PORT, () => {
  console.log(`Server listening at http://localhost:${PORT}`);
});
