const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

// Proxy all requests to the target site
app.use('/', createProxyMiddleware({
  target: 'https://www.youtube.com/', // Replace with your target site
  changeOrigin: true,
  pathRewrite: { '^/': '/' }
}));

app.listen(3000, () => {
  console.log('Proxy running on http://localhost:3000');
});