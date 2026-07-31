const { readFileSync, existsSync } = require('node:fs');
const assert = require('node:assert/strict');

const packageJson = JSON.parse(readFileSync('package.json', 'utf8'));
assert.deepEqual(packageJson.scripts, {
  dev: 'next dev',
  build: 'next build',
  start: 'next start',
  lint: 'next lint'
});
assert.match(packageJson.dependencies.next, /^\^15/);
assert.match(packageJson.dependencies.react, /^\^19/);
assert.match(packageJson.dependencies['react-dom'], /^\^19/);
assert.equal(packageJson.devDependencies['@playwright/test'], undefined);

const tsconfig = JSON.parse(readFileSync('tsconfig.json', 'utf8'));
assert.equal(tsconfig.compilerOptions.rootDir, undefined);
assert.equal(tsconfig.compilerOptions.outDir, undefined);
assert.equal(tsconfig.compilerOptions.declaration, undefined);
assert.equal(tsconfig.compilerOptions.module, 'esnext');
assert.equal(tsconfig.compilerOptions.moduleResolution, 'bundler');
assert.equal(tsconfig.compilerOptions.noEmit, true);
assert.deepEqual(tsconfig.compilerOptions.plugins, [{ name: 'next' }]);
assert.ok(tsconfig.include.includes('.next/types/**/*.ts'));

const nextEnv = readFileSync('next-env.d.ts', 'utf8');
assert.match(nextEnv, /<reference types="next" \/>/);
assert.match(nextEnv, /<reference types="next\/image-types\/global" \/>/);

const nextConfig = readFileSync('next.config.mjs', 'utf8');
assert.match(nextConfig, /typedRoutes:\s*true/);
assert.doesNotMatch(nextConfig, /experimental:\s*\{/);

const page = readFileSync('src/app/page.tsx', 'utf8');
assert.doesNotMatch(page, /next\/dynamic/);
assert.doesNotMatch(page, /ssr:\s*false/);
assert.match(page, /import \{ AriaConversation \} from '@\/components\/conversation\/AriaConversation';/);
assert.match(page, /return <AriaConversation \/>;/);

const layout = readFileSync('src/app/layout.tsx', 'utf8');
assert.match(layout, /import type \{ Metadata \} from 'next';/);
assert.match(layout, /import '\.\/globals\.css';/);
assert.match(layout, /export const metadata/);
assert.match(layout, /<html lang="en">/);
assert.match(layout, /<body>\{children\}<\/body>/);

const globals = readFileSync('src/app/globals.css', 'utf8');
assert.match(globals, /:root/);
assert.equal(existsSync('playwright.config.js'), false);
assert.equal(existsSync('scripts/install-browser-cli.sh'), false);

console.log('Next.js migration audit checks passed');
