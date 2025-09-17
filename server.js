




const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 54972;
const PUBLIC_DIR = 'build';

http.createServer((req, res) => {
  let filePath = PUBLIC_DIR;
  if (req.url !== '/') {
    filePath += req.url;
  } else {
    filePath += '/index.html';
  }

  const ext = path.extname(filePath);
  const contentType = getContentType(ext) || 'text/html';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (ext === '.html') {
        fs.readFile(PUBLIC_DIR + '/404.html', (err, content) => {
          res.writeHead(404, { 'Content-Type': contentType });
          res.end(content);
        });
      } else {
        res.writeHead(404, { 'Content-Type': contentType });
        res.end('404 Not Found');
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content);
    }
  });
}).listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});

function getContentType(ext) {
  switch (ext) {
    case '.css':
      return 'text/css';
    case '.js':
      return 'application/javascript';
    case '.json':
      return 'application/json';
    case '.png':
      return 'image/png';
    case '.jpg':
    case '.jpeg':
      return 'image/jpeg';
    default:
      return null;
  }
}

