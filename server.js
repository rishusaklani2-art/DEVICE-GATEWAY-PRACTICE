const http = require('http');
const fs = require('fs');
const path = require('path');

const DEFAULT_PORT = 3000;
const PORT = Number.parseInt(process.env.PORT || '', 10) || DEFAULT_PORT;

const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
};

const server = http.createServer((req, res) => {
    if (req.url === '/ftp') {
        console.log('FTP Enabled');
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('FTP Enabled');
        return;
    }

    if (req.url === '/telnet') {
        console.log('Telnet Enabled');
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Telnet Enabled');
        return;
    }

    if (req.url === '/ssh') {
        console.log('SSH Enabled');
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('SSH Enabled');
        return;
    }

    if (req.url === '/ntp') {
        console.log('NTP Configuration Enabled');
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('NTP Configuration Enabled');
        return;
    }

    if (req.url === '/datetime') {
        console.log('Date & Time Enabled');
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Date & Time Enabled');
        return;
    }

    if (req.url === '/gpio') {
        console.log('GPIO Enabled');
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('GPIO Enabled');
        return;
    }

    if (req.url === '/device') {
        console.log('Device Configuration Enabled');
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Device Configuration Enabled');
        return;
    }

    if (req.url === '/rs232') {
        console.log('RS232/RS485 Enabled');
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('RS232/RS485 Enabled');
        return;
    }

    if (req.url === '/settings') {
        console.log('Settings Enabled');
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Settings Enabled');
        return;
    }

    if (req.url === '/backup') {
        console.log('Backup & Restore Enabled');
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Backup & Restore Enabled');
        return;
    }

    let filePath = req.url === '/' ? '/index.html' : req.url;
    filePath = path.join(__dirname, filePath);
    const ext = path.extname(filePath);
    const contentType = mimeTypes[ext] || 'application/octet-stream';

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404);
            res.end('Not Found');
            return;
        }
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
    });
});

function startServer(port) {
    server.listen(port, () => {
        const address = server.address();
        const actualPort = typeof address === 'object' && address ? address.port : port;
        console.log(`Server running at http://localhost:${actualPort}`);
    });
}

server.on('error', (err) => {
    if (err && err.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} is already in use.`);
        console.error('Retrying with an automatically assigned free port...');
        startServer(0);
        return;
    }
    throw err;
});

startServer(PORT);
