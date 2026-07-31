import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const html = readFileSync('enhanced-travel-assistant.html', 'utf8');

assert.match(html, /<main class="container">/);
assert.match(html, /function createItinerary\(\)/);
assert.match(html, /id="exportBtn"/);
assert.match(html, /localStorage\.setItem\('solTravelState'/);


const page = readFileSync('src/app/page.tsx', 'utf8');
assert.doesNotMatch(page, /next\/dynamic/);
assert.doesNotMatch(page, /ssr:\s*false/);
assert.match(page, /import \{ AriaConversation \} from '@\/components\/conversation\/AriaConversation';/);
assert.match(page, /return <AriaConversation \/>;/);

console.log('static HTML and App Router checks passed');

