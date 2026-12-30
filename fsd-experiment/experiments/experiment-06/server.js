const http = require('http');
const fs = require('fs');
const path = require('path');

const pages = {
  '/': 'home.html',
  '/about': 'about.html',
  '/contact': 'contact.html'
};

const server = http.createServer((req, res) => {
  const page = pages[req.url];

  if (!page) {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    return res.end('<h1>404 - Page not found</h1>');
  }

  const filePath = path.join(__dirname, 'pages', page);

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      return res.end('Unable to load page');
    }

    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(data);
  });
});

server.listen(3001, () => {
  console.log('Pages server running at http://localhost:3001');
});