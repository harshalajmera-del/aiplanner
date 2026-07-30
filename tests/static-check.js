const { readFileSync, existsSync } = require('node:fs');
const assert = require('node:assert/strict');

assert.ok(existsSync('src/app/page.tsx'));
assert.ok(existsSync('src/components/conversation/AriaConversation.tsx'));
assert.ok(existsSync('src/mcp/server.ts'));
const page = readFileSync('src/components/conversation/AriaConversation.tsx', 'utf8');
const engine = readFileSync('src/features/conversation/engine.ts', 'utf8');
assert.match(engine, /I'm Aria/);
assert.match(engine, /Book Flight/);
assert.match(page, /OpenStreetMap/);
assert.match(page, /Trip workspace appears after you start chatting/);
const css = readFileSync('src/app/globals.css', 'utf8');
assert.match(css, /weather-rain/);
assert.match(css, /weather-thunderstorm/);
console.log('static app checks passed');
