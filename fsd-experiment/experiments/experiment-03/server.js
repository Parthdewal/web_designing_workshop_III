const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });

    res.end(`
        <h1>Welcome to FSD Experiment 3</h1>
        <p>Name: Parth Dewal</p>
        <p>Course: B.Tech CSE</p>
        <p>Roll No: 2500320100801</p>
    `);
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});