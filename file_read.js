const http = require('http');
const fs = require('fs');

const port = process.argv[2];

//  КЛЮЧ: беремо шлях з аргументів
const filePath = process.argv[3] || 'data.json';

http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/data') {
    fs.readFile(filePath, 'utf8', (err, data) => {
      if (err) {
        res.statusCode = 500;
        return res.end();
      }

      try {
        const parsed = JSON.parse(data);

        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(parsed));
      } catch (e) {
        res.statusCode = 400;
        res.end();
      }
    });
  } else {
    res.statusCode = 404;
    res.end();
  }
}).listen(port);