const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 8080;
const root = __dirname;
const products = [
  { sku: 'TQ-MAG-001', name: 'Foundry Runner Jacket', price: 129, category: 'Outerwear', stock: 24 },
  { sku: 'TQ-MAG-002', name: 'Codex Studio Backpack', price: 89, category: 'Accessories', stock: 41 },
  { sku: 'TQ-MAG-003', name: 'Commerce Ops Hoodie', price: 74, category: 'Apparel', stock: 33 }
];

function send(res, status, body, type = 'text/html; charset=utf-8') {
  res.writeHead(status, { 'content-type': type, 'cache-control': 'no-store' });
  res.end(body);
}

http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (url.pathname === '/health') {
    return send(res, 200, JSON.stringify({ ok: true, app: 'thinqit-magento-test-site' }), 'application/json');
  }
  if (url.pathname === '/api/products') {
    return send(res, 200, JSON.stringify({ products }, null, 2), 'application/json');
  }
  const filePath = path.join(root, 'index.html');
  return send(res, 200, fs.readFileSync(filePath, 'utf8'));
}).listen(port, () => {
  console.log(`thinqit-magento-test-site listening on ${port}`);
});
