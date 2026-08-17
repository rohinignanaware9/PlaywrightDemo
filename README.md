# Playwright E2E Test Framework

Overview
- This repository contains a Playwright-based end-to-end (E2E) test framework for web applications.
- Tests are written with `@playwright/test` and organized under the `tests/` folder.

Key files
- `playwright.config.ts` — test runner configuration; reads `ENV`/`PW_ENV` to select `baseURL` and will start a local `webServer` when `ENV=local`.
- `config/environment.ts` — environment-specific base URLs (`qa`, `staging`, `production`).
- `scripts/test-server.js` — lightweight local server used for `local` runs.
- `tests/` — test suites (example, smoke, regression, api).

Prerequisites
- Node.js >= 14 and `npm`.
- (Optional) Corporate VPN or proxy if your environment URLs require it.

Setup
1. Clone the repo and change directory:

```bash
git clone <repo-url>
cd Playwright/Demo
```

2. Install dependencies:

```bash
npm install
npx playwright install
```

3. (Optional) Install `cross-env` if you want to use the npm scripts on Windows:

```bash
npm install -D cross-env
```

Configuration
- The active environment is selected via the `ENV` or `PW_ENV` environment variable. Valid values: `local`, `qa`, `staging`, `production`.
- `config/environment.ts` maps environment names to `baseURL` values. `playwright.config.ts` reads that and sets `use.baseURL`.
- For `local` the `webServer` defined in `playwright.config.ts` will start `scripts/test-server.js` automatically so tests can run without an external server.

Running tests
- Run all tests (default):

```bash
npm run test
```

- Run environment-specific tests (PowerShell):

```powershell
$env:ENV='qa'; npm run test
# headed
$env:ENV='qa'; npm run test:headed
```

- Run environment-specific tests (bash / macOS / Linux):

```bash
ENV=qa npm run test
ENV=qa npm run test:headed
```

- Useful npm scripts (defined in `package.json`):

```bash
npm run test           # run full suite
npm run test:local     # run tests with ENV=local (starts local webServer)
npm run test:qa        # run tests with ENV=qa
npm run test:staging   # run tests with ENV=staging
npm run test:prod      # run tests with ENV=production
npm run test:smoke     # run smoke tests (tests/smoke)
npm run test:regression# run regression tests (tests/regression)
npm run test:headed    # run tests in headed mode
npm run test:debug     # run tests in debug mode
npm run report         # open last HTML report
```

- Run a specific test file or grep by title:

```bash
npx playwright test tests/smoke/login.spec.ts
npx playwright test -g "Login Tests"
```

Debugging
- Run with Playwright API debug logs:

```bash
DEBUG=pw:api ENV=qa npx playwright test -g "Login Tests"
```

- Start Playwright inspector:

```bash
PWDEBUG=1 npx playwright test
```

Reports and artifacts
- HTML report: `playwright-report/index.html` or run `npx playwright show-report`.
- Per-run artifacts: `test-results/` (videos/traces) and `screenshots/`.

Troubleshooting
- If `page.goto` fails with DNS/connection errors when running `qa`/`staging`/`production`:
  - Verify the URL in `config/environment.ts`.
  - Ensure your machine can resolve the host (VPN, proxy, or hosts entry may be required).
  - Quick checks (PowerShell):

```powershell
node -e "console.log(require('./config/environment').environment.qa.baseURL)"
Resolve-DnsName qa.example.com
Invoke-WebRequest https://qa.example.com -UseBasicParsing -SkipCertificateCheck
```

Contact your infra team if the environment host is not reachable.

If you'd like, I can add CI integration (GitHub Actions) or add more detailed contribution and test-writing guidelines.
