const http = require('http');

const server = http.createServer((req, res) => {
    res.setHeader('Cache-Control', 'no-store');

    if (req.url === '/') {
        res.writeHead(200, {
            'Content-Type': 'text/plain; charset=utf-8'
        });
        return res.end('Hello! Welcome to the FSD Node.js server.');
    }

    if (req.url === '/about') {
        res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8',
            'X-Course': 'FSD'
        });
        return res.end('<h1>About</h1><p>Custom Node.js HTTP server with response headers.</p>');
    }

    if (req.url === '/info') {
        res.writeHead(200, {
            'Content-Type': 'application/json'
        });
        return res.end(JSON.stringify({
            server: 'Node.js HTTP',
            method: req.method,
            url: req.url,
            version: process.version
        }));
    }

    res.writeHead(404, {
        'Content-Type': 'application/json'
    });
    res.end(JSON.stringify({
        error: 'Route not found'
    }));
});

server.listen(3005, () => {
    console.log('Server running at http://localhost:3005');
});