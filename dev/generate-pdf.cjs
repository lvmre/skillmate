const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

(async () => {
  const outputPath = path.resolve(__dirname, '..', 'public', 'SAGMA-eduSYMS-Proposal.pdf');
  const htmlPath = path.resolve(__dirname, 'proposal-report.html');

  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  console.log('Loading', htmlPath);
  await page.goto('file:///' + htmlPath.replace(/\\/g, '/'), {
    waitUntil: 'networkidle0',
    timeout: 30000
  });

  // Wait for fonts to load
  await page.evaluate(() => document.fonts.ready);
  await new Promise(r => setTimeout(r, 2000));

  // Verify pages
  const pageCount = await page.$$eval('.page', els => els.length);
  console.log(`Found ${pageCount} pages in report`);

  console.log('Generating PDF...');
  await page.pdf({
    path: outputPath,
    format: 'A4',
    printBackground: true,
    margin: { top: 0, bottom: 0, left: 0, right: 0 },
    preferCSSPageSize: true
  });

  const stats = fs.statSync(outputPath);
  console.log(`PDF saved: ${outputPath} (${(stats.size / 1024).toFixed(0)} KB, ${stats.size} bytes)`);

  await browser.close();
  console.log('Done.');
})();
