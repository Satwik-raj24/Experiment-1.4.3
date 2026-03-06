const http = require('http');

function makeRequest(method, path, data) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: path,
      method: method,
      headers: { 'Content-Type': 'application/json' }
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        console.log(`${method} ${path}:`, JSON.parse(body));
        resolve();
      });
    });

    req.on('error', reject);
    if (data) req.write(JSON.stringify(data));
    req.end();
  });
}

async function test() {
  await makeRequest('POST', '/api/reset');
  await makeRequest('POST', '/api/book', { userId: 'user1', seatId: '5' });
  await makeRequest('POST', '/api/book', { userId: 'user2', seatId: '10' });
  await makeRequest('POST', '/api/book', { userId: 'user3', seatId: '5' }); // Should fail
  await makeRequest('GET', '/api/seats');
}

test();
