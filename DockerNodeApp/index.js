
const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });

    res.end(`
        <h1>Welcome to My Node.js Application</h1>
        <h2>Docker Containerization</h2>
        <p>Name: Amay Ghivare</p>
        <p>Course: BCA</p>
        <h3>Application Running Successfully!</h3>
    `);
});

server.listen(3000, () => {
    console.log('Server running on port 3000');
});
