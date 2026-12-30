const http = require('http');

const PORT = process.env.PORT || 3002;

const items = [
  { id: 1, name: 'Graph Notebook' },
  { id: 2, name: 'Gel Pen Set' },
  { id: 3, name: 'USB Flash Drive' }
];
let nextItemId = 4;

function respondJson(res, statusCode, data) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data, null, 2));
}

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    let rawData = '';
    req.on('data', (chunk) => {
      rawData += chunk.toString();
    });
    req.on('end', () => {
      if (!rawData) return resolve({});
      try {
        resolve(JSON.parse(rawData));
      } catch {
        reject(new Error('Invalid JSON payload.'));
      }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const { method, url } = req;
  const pathname = url.split('?')[0];

  try {
    if (method === 'GET' && pathname === '/') {
      return respondJson(res, 200, {
        message: 'HTTP Methods Demo Server',
        routes: ['GET /items', 'POST /items', 'PUT /items/:id', 'DELETE /items/:id']
      });
    }

    if (method === 'GET' && pathname === '/items') {
      return respondJson(res, 200, { count: items.length, items });
    }

    if (method === 'POST' && pathname === '/items') {
      const body = await readRequestBody(req);
      if (!body.name || !String(body.name).trim()) {
        return respondJson(res, 400, { error: 'Field "name" is required.' });
      }
      const created = { id: nextItemId++, name: String(body.name).trim() };
      items.push(created);
      return respondJson(res, 201, { message: 'Item created.', item: created });
    }

    const match = pathname.match(/^\/items\/(\d+)$/);
    if (match) {
      const itemId = Number(match[1]);
      const itemIndex = items.findIndex((item) => item.id === itemId);

      if (method === 'PUT') {
        if (itemIndex === -1) {
          return respondJson(res, 404, { error: `Item ${itemId} not found.` });
        }
        const body = await readRequestBody(req);
        if (!body.name || !String(body.name).trim()) {
          return respondJson(res, 400, { error: 'Field "name" is required.' });
        }
        items[itemIndex].name = String(body.name).trim();
        return respondJson(res, 200, { message: 'Item updated.', item: items[itemIndex] });
      }

      if (method === 'DELETE') {
        if (itemIndex === -1) {
          return respondJson(res, 404, { error: `Item ${itemId} not found.` });
        }
        const [removed] = items.splice(itemIndex, 1);
        return respondJson(res, 200, { message: 'Item deleted.', item: removed });
      }
    }

    respondJson(res, 404, { error: `Route ${method} ${pathname} not found.` });
  } catch (error) {
    respondJson(res, 400, { error: error.message });
  }
});

server.listen(PORT, () => {
  console.log(`HTTP Methods server running at http://localhost:${PORT}`);
});
