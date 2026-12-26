const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const files = {
  '/': ['index.html','text/html; charset=utf-8'],
  '/index.html': ['index.html','text/html; charset=utf-8'],
  '/style.css': ['style.css','text/css; charset=utf-8'],
  '/app.js': ['app.js','text/javascript; charset=utf-8'],
  '/data.js': ['data.js','text/javascript; charset=utf-8'],
  '/hero.png': ['hero.png','image/png']
};
const port = Number(process.env.PORT || 8080);
http.createServer((req,res) => {
  const url = new URL(req.url,'http://localhost');
  const entry = files[url.pathname];
  if (!entry || !['GET','HEAD'].includes(req.method)) {
    res.writeHead(404, {'Content-Type':'text/plain; charset=utf-8'});
    return res.end('Not found');
  }
  fs.readFile(path.join(__dirname, entry[0]), (err, data) => {
    if(err) {res.writeHead(500);return res.end('Unable to load app file');}
    res.writeHead(200, {'Content-Type':entry[1]});
    res.end(req.method === 'HEAD' ? undefined : data);
  });
}).listen(port, '127.0.0.1', () => console.log('FORM is running at http://localhost:'+port));
