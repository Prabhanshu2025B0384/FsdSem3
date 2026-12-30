const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3003;

function sendHtmlPage(res, fileName) {
  const filePath = path.join(__dirname, 'views', fileName);

  fs.readFile(filePath, 'utf-8', (err, content) => {
    if (err) {
      return res.status(500).send('<h1>500 - Could not read HTML file</h1>');
    }
    res.status(200).set('Content-Type', 'text/html; charset=utf-8').send(content);
  });
}

app.get('/', (req, res) => sendHtmlPage(res, 'index.html'));
app.get('/about', (req, res) => sendHtmlPage(res, 'about.html'));
app.get('/contact', (req, res) => sendHtmlPage(res, 'contact.html'));

app.use((req, res) => {
  res.status(404).send('<h1>404 - Page Not Found</h1><p><a href="/">Return Home</a></p>');
});

app.listen(PORT, () => {
  console.log(`Express HTML server running at http://localhost:${PORT}`);
});
