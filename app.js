
const http = require('http');
const server = http.createServer((req, res) => {
    res.end('Hello DevOps World');
});
server.listen(3000);
