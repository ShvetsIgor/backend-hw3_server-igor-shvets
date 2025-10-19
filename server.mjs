import http from "http";
import * as fs from "node:fs";

const server = http.createServer((request, response) => {

    const myUrl = new URL(request.url, 'http://localhost:5050');

    if (myUrl.pathname === '/') {
        fs.readFile('./index.html', (err, data) => {
            if (err) {
                response.writeHead(404, {'Content-Type': 'text/html'});
                response.end('ERROR 404: Page not found');
                return;
            }
            response.writeHead(200, {'Content-Type': 'text/html'});
            response.end(data);
        })
        return;
    }
    if (myUrl.pathname === '/script.js') {
        fs.readFile('./script.js', (err, data) => {
            if (err) {
                response.writeHead(404, { 'Content-Type': 'text/html' });
                response.end('ERROR 404: Page not found');
                return;
            }
            response.writeHead(200, { 'Content-Type': 'text/javascript' });
            response.end(data);
        })
        return;
    }

    if (myUrl.pathname === '/time') {
        response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        response.end(`<div style="font-size: 26px; margin: 0 auto; text-align: center">${new Date().toString()}</div>`);
        return;
    }
    if (myUrl.pathname === '/hello') {
        const name = myUrl.searchParams.get('name');
        response.writeHead(200, { 'Content-Type': 'text/html' });
        response.end(`Hello, ${name}`)
        return;
    }

    response.writeHead(404, { 'Content-Type': 'text/html' });
    response.end('ERROR 404: Page not found');

});

server.listen(5050, () => {
    console.log('Server is running on http://localhost:5050');
});