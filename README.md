# Saucedemo E2E Automation

End-to-end UI automation for Saucedemo.com using Playwright, TypeScript, and Page Object Model (POM). Demonstrates data-driven testing, cross-browser support, and robust assertions.

## Features
- POM for maintainability
- Data-driven login (positive/negative)
- E2E flow: Login > Add to Cart > Checkout
- Cross-browser (Chromium, Firefox, WebKit)
- HTML reports for CI/CD (e.g., Jenkins integration ready)

## Setup
1. Clone repo: `git clone https://github.com/rbcausing/saucedemo-e2e-automation.git`
2. `npm install`
3. `npx playwright install`

## Run Tests
- All: `npx playwright test`
- With UI: `npx playwright test --ui`
- Reports: Open `playwright-report/index.html`

## Skills Demonstrated
- Playwright/TypeScript for automation
- Agile QA practices: Assertions, waits, error handling
- GitHub for portfolio building

Built as part of my QA journey—feedback welcome!