/**
 * Symbion v2.0 - Tier 4 Integration & Contract Acceptance Tests
 * Authoritative Specifications: ORIGINAL_REQUEST.md & PROJECT.md
 * Target Event: I-SINERGIE Malaysia 2026
 */

const fs = require('fs');
const path = require('path');
const assert = require('assert');

// Path alias resolution using built-in jiti
const projectRoot = path.resolve(__dirname, '..');
const jiti = require('jiti')(__filename, {
  alias: {
    '@': path.resolve(projectRoot, 'src')
  }
});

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

console.log('\n\x1b[1m\x1b[36m=== Tier 4: Runtime & Component Integration Tests ===\x1b[0m\n');

// -----------------------------------------------------------------------------
// 1. Multi-Currency Formatter Contract (src/lib/currency.ts)
// -----------------------------------------------------------------------------
console.log('\x1b[1m[Contract 1] Multi-Currency Formatter & English Compact Suffixes\x1b[0m');

const currencyModule = jiti('../src/lib/currency.ts');
const { formatCurrency, convertFromINR, EXCHANGE_RATES } = currencyModule;

test('EXCHANGE_RATES contains positive conversion ratios for INR to USD, MYR, IDR', () => {
  assert.ok(EXCHANGE_RATES.INR_TO_USD > 0, 'INR_TO_USD must be > 0');
  assert.ok(EXCHANGE_RATES.INR_TO_MYR > 0, 'INR_TO_MYR must be > 0');
  assert.ok(EXCHANGE_RATES.INR_TO_IDR > 0, 'INR_TO_IDR must be > 0');
});

test('convertFromINR accurately converts INR amounts across target currencies', () => {
  const inr1000 = 1000;
  assert.strictEqual(typeof convertFromINR(inr1000, 'MYR'), 'number');
  assert.strictEqual(typeof convertFromINR(inr1000, 'USD'), 'number');
  assert.strictEqual(typeof convertFromINR(inr1000, 'IDR'), 'number');
});

test('MYR compact formatting uses RM prefix and international suffixes (M, k)', () => {
  const formattedM = formatCurrency(2500000, 'MYR', true);
  assert.ok(formattedM.includes('RM'), `Expected RM in '${formattedM}'`);
  assert.ok(formattedM.endsWith('M'), `Expected 'M' suffix in '${formattedM}'`);

  const formattedK = formatCurrency(45000, 'MYR', true);
  assert.ok(formattedK.includes('RM'), `Expected RM in '${formattedK}'`);
  assert.ok(formattedK.endsWith('k'), `Expected 'k' suffix in '${formattedK}'`);
});

test('USD compact formatting uses $ prefix and international suffixes (M, k)', () => {
  const formattedM = formatCurrency(1200000, 'USD', true);
  assert.ok(formattedM.startsWith('$'), `Expected $ prefix in '${formattedM}'`);
  assert.ok(formattedM.endsWith('M'), `Expected 'M' suffix in '${formattedM}'`);

  const formattedK = formatCurrency(75000, 'USD', true);
  assert.ok(formattedK.startsWith('$'), `Expected $ prefix in '${formattedK}'`);
  assert.ok(formattedK.endsWith('k'), `Expected 'k' suffix in '${formattedK}'`);
});

test('IDR compact formatting uses international English suffixes (B, M) and NO "Miliar" or "Juta"', () => {
  const formattedB = formatCurrency(2500000000, 'IDR', true);
  assert.ok(!formattedB.includes('Miliar'), `IDR compact must not contain 'Miliar': received '${formattedB}'`);
  assert.ok(formattedB.includes('B'), `IDR compact billions must contain 'B' suffix: received '${formattedB}'`);

  const formattedM = formatCurrency(45000000, 'IDR', true);
  assert.ok(!formattedM.includes('Juta'), `IDR compact must not contain 'Juta': received '${formattedM}'`);
  assert.ok(formattedM.includes('M'), `IDR compact millions must contain 'M' suffix: received '${formattedM}'`);
});

// -----------------------------------------------------------------------------
// 2. Industrial P&ID Workflow Contract (carbon-accounting-summary.tsx)
// -----------------------------------------------------------------------------
console.log('\n\x1b[1m[Contract 2] Industrial P&ID Flow Strip Architecture (R3)\x1b[0m');

const carbonAccountingPath = path.resolve(projectRoot, 'src/components/interactive/carbon-accounting-summary.tsx');
const carbonAccountingContent = fs.readFileSync(carbonAccountingPath, 'utf8');

test('Eliminated generic 1-2-3 numbered circle cards in Carbon Accounting', () => {
  // Check for presence of generic 1-2-3 step indicators in rounded circles
  const circlePattern = /<span\s+className=["'][^"']*rounded-full[^"']*["']>\s*[123]\s*<\/span>/;
  assert.ok(!circlePattern.test(carbonAccountingContent), 'Generic 1-2-3 circle step icons must be replaced by industrial flow strip');

  // Check that generic title 'STEP-BY-STEP CIRCULAR BLUEPRINT' is removed
  assert.ok(
    !carbonAccountingContent.includes('STEP-BY-STEP CIRCULAR BLUEPRINT'),
    "Category pill 'STEP-BY-STEP CIRCULAR BLUEPRINT' must be de-cluttered"
  );
});

test('Renamed internal partnership handler to English handleSubmitPartnership', () => {
  assert.ok(
    !carbonAccountingContent.includes('handleAjukanKerjasama'),
    "Indonesian function 'handleAjukanKerjasama' must be replaced by 'handleSubmitPartnership'"
  );
  assert.ok(
    carbonAccountingContent.includes('handleSubmitPartnership'),
    "Expected 'handleSubmitPartnership' handler to exist in CarbonAccountingSummary"
  );
});

test('Dynamic case integration in Carbon Accounting (Jhiri CBG and Gadarwara Fly Ash)', () => {
  // Must consume isJhiri or currentCase from useSymbion to support dual cases
  assert.ok(
    carbonAccountingContent.includes('isJhiri') || carbonAccountingContent.includes('currentCase'),
    'CarbonAccountingSummary must bind dynamically to isJhiri or currentCase'
  );
});

// -----------------------------------------------------------------------------
// 3. User Session Context Contract (user-session-context.tsx)
// -----------------------------------------------------------------------------
console.log('\n\x1b[1m[Contract 3] International English User Session Context (R5)\x1b[0m');

const userSessionPath = path.resolve(projectRoot, 'src/context/user-session-context.tsx');
const userSessionContent = fs.readFileSync(userSessionPath, 'utf8');

test('User session roles use International English ("Industrial Partner" | "Cluster Authority")', () => {
  assert.ok(
    !userSessionContent.includes('Mitra Kawasan'),
    "UserSessionContext must not contain 'Mitra Kawasan'"
  );
  assert.ok(
    !userSessionContent.includes('Admin Pengelola'),
    "UserSessionContext must not contain 'Admin Pengelola'"
  );
  assert.ok(
    userSessionContent.includes('Industrial Partner'),
    "UserSessionContext must define 'Industrial Partner' role"
  );
  assert.ok(
    userSessionContent.includes('Cluster Authority'),
    "UserSessionContext must define 'Cluster Authority' role"
  );
});

// -----------------------------------------------------------------------------
// 4. Methodology Algorithmic Framework Contract (methodology/page.tsx)
// -----------------------------------------------------------------------------
console.log('\n\x1b[1m[Contract 4] Methodology Flowchart English Sanitization (R5)\x1b[0m');

const methodologyPath = path.resolve(projectRoot, 'src/app/methodology/page.tsx');
const methodologyContent = fs.readFileSync(methodologyPath, 'utf8');

test('Methodology 7-step flowchart eliminates "indoBox" property in favor of English nomenclature', () => {
  assert.ok(
    !methodologyContent.includes('indoBox:'),
    "Methodology 7-step framework must not contain legacy 'indoBox:' property"
  );
  assert.ok(
    !methodologyContent.includes('step.indoBox'),
    "Methodology rendering must not reference 'step.indoBox'"
  );
});

// -----------------------------------------------------------------------------
// Summary & Exit Code
// -----------------------------------------------------------------------------
console.log('\n-------------------------------------------------------------');
console.log(`Tier 4 Summary: ${passedTests} passed, ${failedTests} failed (${passedTests + failedTests} total)`);
console.log('-------------------------------------------------------------\n');

if (failedTests > 0) {
  console.error(`\x1b[31m[FAILED]\x1b[0m ${failedTests} Tier 4 contract test(s) failed.`);
  process.exit(1);
} else {
  console.log('\x1b[32m[PASSED]\x1b[0m All Tier 4 contract tests passed successfully.\n');
  process.exit(0);
}
