const http = require('http');
const fs = require('fs');

const port = process.argv[2];

http.createServer((req, res) => {
  if (req.method === 'PUT' && req.url.startsWith('/data/')) {
    const id = Number(req.url.split('/')[2]);

    let body = '';

    req.on('data', chunk => {
      body += chunk;
    });

    req.on('end', () => {
      let update;

      try {
        update = JSON.parse(body);
      } catch (e) {
        res.statusCode = 400;
        return res.end();
      }

      fs.readFile('data.json', 'utf8', (err, data) => {
        if (err) {
          res.statusCode = 500;
          return res.end();
        }

        let arr;

        try {
          arr = JSON.parse(data);
        } catch (e) {
          res.statusCode = 500;
          return res.end();
        }

        const index = arr.findIndex(item => item.id === id);

        if (index === -1) {
          res.statusCode = 404;
          return res.end();
        }

        arr[index] = { ...arr[index], ...update };

        fs.writeFile('data.json', JSON.stringify(arr), err => {
          if (err) {
            res.statusCode = 500;
            return res.end();
          }

          res.statusCode = 200;
          res.end();
        });
      });
    });

  } else {
    res.statusCode = 404;
    res.end();
  }
}).listen(port);