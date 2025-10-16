import http from "http";

const server = http.createServer((request, response) => {

    const myUrl = new URL(request.url, 'http://localhost:5050');

    if (myUrl.pathname === '/') {
        response.writeHead(200, { 'Content-Type': 'text/html' });
        response.end('<div style="font-size: 26px; margin: 0 auto; text-align: center">WELCOME!</div>');
    }
    else if (myUrl.pathname === '/time') {
        response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        response.end(`<div style="font-size: 26px; margin: 0 auto; text-align: center">${new Date().toString()}</div>`);
    }
    else if (myUrl.pathname === '/hello') {
        const name = myUrl.searchParams.get('name');
        response.writeHead(200, { 'Content-Type': 'text/html' });
        response.end(`Hello, ${name}`)
    }
    else {
        response.writeHead(404, { 'Content-Type': 'text/html' });
        response.end('ERROR 404: Page not found');
    }
});

server.listen(5050, () => {
    console.log('Server is running on http://localhost:5050');
});