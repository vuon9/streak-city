// Opens the site in a hidden Chrome for the tools.
const { chromium } = require('playwright-core'), { serve } = require('./serve.cjs');
module.exports = async function open() {
  const server = await serve(0, '127.0.0.1'), base = `http://127.0.0.1:${server.address().port}`, args = ['--enable-unsafe-swiftshader'];
  const browser = await chromium.launch({ channel: 'chrome', args }).catch(() => chromium.launch({ args })).catch(() => { throw new Error('Google Chrome was not found. Install it, or run: npx playwright-core install chromium'); });
  return { browser, base, close: async () => { await browser.close(); server.close(); } };
};
