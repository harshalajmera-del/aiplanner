const { readFileSync } = require('node:fs');
const assert = require('node:assert/strict');

const html = readFileSync('enhanced-travel-assistant.html', 'utf8');

assert.match(html, /<main class="container">/);
assert.match(html, /function createItinerary\(\)/);
assert.match(html, /function createCountryCards\(\)/);
assert.match(html, /weather-bg-snow/);
assert.match(html, /weather-bg-lightning/);
assert.match(html, /id="exportBtn"/);
assert.match(html, /localStorage\.setItem\('solTravelState'/);

console.log('static HTML checks passed');
