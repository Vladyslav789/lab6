const http = require('http');
const fs = require('fs');

const port = process.argv[2];
const filePath = process.argv[3] || 'data.json';

http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/data') {
    let body = '';

    req.on('data', chunk => {
      body += chunk;
    });

    req.on('end', () => {
      try {
        const json = JSON.parse(body);

        fs.writeFile(filePath, JSON.stringify(json), err => {
          if (err) {
            res.statusCode = 500;
            return res.end();
          }

          res.statusCode = 200;
          res.end();
        });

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