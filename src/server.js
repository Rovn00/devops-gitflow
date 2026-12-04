const { createServer } = require('node:http');
const greeting = require('./message');

createServer((_request, response) => {
  response.writeHead(200, { 'content-type': 'text/plain; charset=utf-8' });
  response.end(greeting());
}).listen(3000, '0.0.0.0');
