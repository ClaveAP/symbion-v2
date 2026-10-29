/**
 * Symbion v2.0 - Milestone 1 Adversarial Challenge & Verification Suite
 * Role: Challenger M1-2 (critic, specialist)
 * Target Files:
 *   - src/app/login/page.tsx
 *   - src/components/layout/user-profile-menu.tsx
 */

const fs = require('fs');
const path = require('path');
const assert = require('assert');
const { execSync } = require('child_process');

const projectRoot = path.resolve(__dirname, '..');
const loginFilePath = path.resolve(projectRoot, 'src/app/login/page.tsx');
const profileMenuFilePath = path.resolve(projectRoot, 'src/components/layout/user-profile-menu.tsx');

let passedTests = 0;
let failedTests = 0;
const failures = [];

function test(name, fn) {
  try {
    fn();
    console.log(`  \x1b[32m✔\x1b[0m ${name}`);
    passedTests++;
  } catch (err) {
    console.log(`  \x1b[31m✖\x1b[0m ${name}`);
    console.log(`    \x1b[33mError:\x1b[0m ${err.message}`);
    failures.push({ name, error: err.message });
    failedTests++;
  }
}

// -----------------------------------------------------------------------------
// WCAG 2.1 Luminance and Contrast Math Engine
// -----------------------------------------------------------------------------
function hexToRgb(hex) {
  hex = hex.replace('#', '');
  if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
  const num = parseInt(hex, 16);
  return [num >> 16, (num >> 8) & 255, num & 255];
}

function srgbToLinear(c) {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

function getLuminance([r, g, b]) {
  return 0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b);
}

function getContrast(hex1, hex2) {
  const lum1 = getLuminance(hexToRgb(hex1));
  const lum2 = getLuminance(hexToRgb(hex2));
  const l1 = Math.max(lum1, lum2);
  const l2 = Math.min(lum1, lum2);
  return (l1 + 0.05) / (l2 + 0.05);
}

function alphaBlend(fgHex, bgHex, alpha) {
  const fg = hexToRgb(fgHex);
  const bg = hexToRgb(bgHex);
  return [
    Math.round(fg[0] * alpha + bg[0] * (1 - alpha)),
    Math.round(fg[1] * alpha + bg[1] * (1 - alpha)),
    Math.round(fg[2] * alpha + bg[2] * (1 - alpha))
  ];
}

function getContrastWithAlpha(fgHex, bgHex, alpha) {
  const blendedFg = alphaBlend(fgHex, bgHex, alpha);
  const lum1 = getLuminance(blendedFg);
  const lum2 = getLuminance(hexToRgb(bgHex));
  const l1 = Math.max(lum1, lum2);
  const l2 = Math.min(lum1, lum2);
  return (l1 + 0.05) / (l2 + 0.05);
}

console.log('\n\x1b[1m\x1b[35m=== Adversarial Test Suite: Milestone 1 Verification ===\x1b[0m\n');

// -----------------------------------------------------------------------------
// Section 1: Mathematical Contrast Verifications
// -----------------------------------------------------------------------------
console.log('\x1b[1m[Challenge 1] Mathematical WCAG 2.1 Contrast Ratios\x1b[0m');

test('Login background (#f8fafc) vs primary text-slate-900 (#0f172a) exceeds WCAG AAA (>= 7:1)', () => {
  const ratio = getContrast('#0f172a', '#f8fafc');
  assert.ok(ratio >= 7.0, `Expected contrast >= 7.0:1, got ${ratio.toFixed(2)}:1`);
});

test('Selection background (#2c7a4b) vs selection text (white #ffffff) exceeds WCAG AA (>= 4.5:1)', () => {
  const ratio = getContrast('#ffffff', '#2c7a4b');
  assert.ok(ratio >= 4.5, `Expected contrast >= 4.5:1, got ${ratio.toFixed(2)}:1`);
});

test('Logout button hover state text-rose-800 (#9f1239) on bg-rose-50 (#fff1f2) exceeds WCAG AAA (>= 7:1)', () => {
  const ratio = getContrast('#9f1239', '#fff1f2');
  assert.ok(ratio >= 7.0, `Expected contrast >= 7.0:1, got ${ratio.toFixed(2)}:1`);
});

test('Logout button normal state text-rose-700 (#be123c) on white (#ffffff) exceeds WCAG AA (>= 4.5:1)', () => {
  const ratio = getContrast('#be123c', '#ffffff');
  assert.ok(ratio >= 4.5, `Expected contrast >= 4.5:1, got ${ratio.toFixed(2)}:1`);
});

test('Logout button hover state text-rose-700 (#be123c) on bg-rose-50 (#fff1f2) exceeds WCAG AA (>= 4.5:1)', () => {
  const ratio = getContrast('#be123c', '#fff1f2');
  assert.ok(ratio >= 4.5, `Expected contrast >= 4.5:1, got ${ratio.toFixed(2)}:1`);
});

test('Header platform badge text (#2c7a4b) on bg-emerald-100 (#d1fae5) exceeds WCAG AA (>= 4.5:1)', () => {
  const ratio = getContrast('#2c7a4b', '#d1fae5');
  assert.ok(ratio >= 4.5, `Expected contrast >= 4.5:1, got ${ratio.toFixed(2)}:1`);
});

test('Submit CTA button white (#ffffff) on brand green (#2c7a4b) exceeds WCAG AA (>= 4.5:1)', () => {
  const ratio = getContrast('#ffffff', '#2c7a4b');
  assert.ok(ratio >= 4.5, `Expected contrast >= 4.5:1, got ${ratio.toFixed(2)}:1`);
});

test('Right showcase panel text-emerald-100/80 on dark bg (#0e3b25) exceeds WCAG AAA (>= 7:1)', () => {
  const ratio = getContrastWithAlpha('#d1fae5', '#0e3b25', 0.8);
  assert.ok(ratio >= 7.0, `Expected contrast >= 7.0:1, got ${ratio.toFixed(2)}:1`);
});

// -----------------------------------------------------------------------------
// Section 2: Visual Tells & Anti-Slop in src/app/login/page.tsx
// -----------------------------------------------------------------------------
console.log('\n\x1b[1m[Challenge 2] Visual Hygiene & Anti-Slop Elimination (login/page.tsx)\x1b[0m');

const loginContent = fs.readFileSync(loginFilePath, 'utf8');

test('No blur-3xl or blur-2xl gradient orbs in login page', () => {
  assert.ok(!loginContent.includes('blur-3xl'), 'Found forbidden blur-3xl in login/page.tsx');
  assert.ok(!loginContent.includes('blur-2xl'), 'Found forbidden blur-2xl in login/page.tsx');
});

test('No radial-gradient dot wallpaper in login page', () => {
  assert.ok(!loginContent.includes('radial-gradient(#94a3b8'), 'Found forbidden radial-gradient wallpaper in login/page.tsx');
});

test('No decorative animate-pulse on status indicator dot in login page', () => {
  const lines = loginContent.split('\n');
  const dotLine = lines.find(l => l.includes('System Operational'));
  assert.ok(dotLine, 'System Operational badge must exist');
  assert.ok(!loginContent.includes('bg-emerald-500 animate-pulse'), 'Pulsing status dot must be eliminated');
  assert.ok(loginContent.includes('bg-emerald-600 shrink-0 inline-block'), 'Expected solid calm indicator bg-emerald-600');
});

test('High-contrast selection tokens applied on login page root container', () => {
  assert.ok(
    loginContent.includes('selection:bg-[#2c7a4b] selection:text-white'),
    'Expected high-contrast selection tokens in login/page.tsx'
  );
  assert.ok(
    !loginContent.includes('selection:bg-emerald-100'),
    'Forbidden low-contrast selection:bg-emerald-100 still present'
  );
});

test('Engineering grid surface structure with 48px module exists', () => {
  assert.ok(loginContent.includes('48px 48px'), 'Expected 48px 48px architectural grid in login/page.tsx');
  assert.ok(loginContent.includes('SYS_ID: SYMBION-IS-DSS-V2.0'), 'Expected engineering coordinate watermark in login/page.tsx');
});

// -----------------------------------------------------------------------------
// Section 3: Semantic Tokens & Interaction in src/components/layout/user-profile-menu.tsx
// -----------------------------------------------------------------------------
console.log('\n\x1b[1m[Challenge 3] Contrast & Semantic Action Hardening (user-profile-menu.tsx)\x1b[0m');

const profileMenuContent = fs.readFileSync(profileMenuFilePath, 'utf8');

test('Logout button does not use gray text on colored rose-50 hover background', () => {
  assert.ok(
    !profileMenuContent.includes('text-slate-700 hover:bg-rose-50'),
    'Forbidden text-slate-700 with hover:bg-rose-50 found in user-profile-menu.tsx'
  );
  assert.ok(
    !profileMenuContent.includes('text-slate-400 group-hover:text-rose-600'),
    'Forbidden text-slate-400 icon with group-hover found in user-profile-menu.tsx'
  );
});

test('Logout action uses semantic rose token system', () => {
  assert.ok(
    profileMenuContent.includes('text-rose-700 hover:bg-rose-50 hover:text-rose-800'),
    'Expected semantic rose tokens on logout button'
  );
  assert.ok(
    profileMenuContent.includes('text-rose-600 group-hover:text-rose-700'),
    'Expected semantic rose tokens on logout icon'
  );
});

test('Keyboard navigation: Escape key closes menu and restores trigger focus', () => {
  assert.ok(profileMenuContent.includes('event.key === "Escape"'), 'Expected Escape key listener in user-profile-menu.tsx');
  assert.ok(profileMenuContent.includes('triggerRef.current?.focus()'), 'Expected focus restoration to triggerRef on Escape');
});

test('Click outside event listeners properly removed on unmount / close', () => {
  assert.ok(profileMenuContent.includes('document.removeEventListener("mousedown", handleClickOutside)'), 'Expected mousedown cleanup');
  assert.ok(profileMenuContent.includes('document.removeEventListener("touchstart", handleClickOutside)'), 'Expected touchstart cleanup');
});

// -----------------------------------------------------------------------------
// Section 4: Impeccable Detector Tool Execution
// -----------------------------------------------------------------------------
console.log('\n\x1b[1m[Challenge 4] Impeccable Detector Scan\x1b[0m');

test('Impeccable detector reports 0 anti-patterns on Milestone 1 files', () => {
  const detectorPath = '/Users/admin/.gemini/config/skills/impeccable/scripts/impeccable';
  const cmd = `${detectorPath} detect --json src/app/login/page.tsx src/components/layout/user-profile-menu.tsx`;
  const result = execSync(cmd, { cwd: projectRoot, encoding: 'utf8' });
  const parsed = JSON.parse(result.trim() || '[]');
  assert.strictEqual(parsed.length, 0, `Expected 0 anti-patterns, got: ${JSON.stringify(parsed)}`);
});

// -----------------------------------------------------------------------------
// Summary & Exit Code
// -----------------------------------------------------------------------------
console.log('\n-------------------------------------------------------------');
console.log(`Adversarial Suite Summary: ${passedTests} passed, ${failedTests} failed (${passedTests + failedTests} total)`);
console.log('-------------------------------------------------------------\n');

if (failedTests > 0) {
  console.error(`\x1b[31m[FAILED]\x1b[0m ${failedTests} adversarial test(s) failed.`);
  process.exit(1);
} else {
  console.log('\x1b[32m[PASSED]\x1b[0m All Milestone 1 adversarial tests passed successfully.\n');
  process.exit(0);
}
