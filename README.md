# 📱 Bagisto Mobile Automation Framework

> A production-quality Mobile Automation Framework built using **WebdriverIO**, **Appium**, **TypeScript**, and **Cucumber (BDD)** demonstrating scalable framework design, reusable components, reporting, and CI/CD readiness.

---

## Overview

This project demonstrates the design and implementation of a production-ready mobile automation framework for the Bagisto Android application.

The framework has been designed with maintainability, scalability, and reusability in mind by following industry best practices such as:

- Page Object Model (POM)
- Reusable Framework Utilities
- Driver Management
- Explicit Wait Strategy
- Centralized Configuration
- Rich Allure Reporting
- BDD using Cucumber
- CI/CD Ready

---

# Technology Stack

| Technology | Purpose |
|------------|---------|
| WebdriverIO | Test Automation Framework |
| Appium | Mobile Automation |
| TypeScript | Programming Language |
| Cucumber | BDD Framework |
| Allure Reports | Test Reporting |
| Node.js | Runtime Environment |
| Android Emulator / Real Device | Test Execution |
| Jenkins | Continuous Integration |

---

# Framework Architecture

```
                    Cucumber Feature Files
                              │
                              ▼
                     Step Definitions
                              │
                              ▼
                      Page Object Model
                              │
                              ▼
                        Base Page Layer
                              │
        ┌──────────────┬──────────────┬──────────────┐
        ▼              ▼              ▼
    DriverManager   Wait Utilities   Config Reader
        │              │              │
        └──────────────┴──────────────┘
                       │
                       ▼
              WebdriverIO + Appium
                       │
                       ▼
          Android Emulator / Real Device
                       │
                       ▼
            Assertions + Screenshots
                       │
                       ▼
                 Allure Reporting
                       │
                       ▼
                 Jenkins Pipeline
```

---

# Project Structure

```
Bagisto-Mobile-Automation
│
├── apps
│      └── Application APK
│
├── config
│      └── Configuration Files
│
├── features
│      ├── ecommerce
│      ├── pageobjects
│      └── step-definitions
│
├── hooks
│
├── pages
│      ├── BasePage.ts
│      ├── HomePage.ts
│      ├── CategoriesPage.ts
│      ├── SearchPage.ts
│      ├── ProductPage.ts
│      └── CartPage.ts
│
├── utils
│      ├── ConfigReader.ts
│      ├── WaitUtils.ts
│      ├── ScreenshotUtil.ts
│      └── DriverManager.ts
│
├── reports
│
├── screenshots
│
├── package.json
├── tsconfig.json
└── wdio.conf.ts
```

---

# Framework Components

## Feature Files

BDD scenarios written using Gherkin syntax.

Example

```gherkin
Scenario: Purchase Product

Given I launch the application

When I open Categories

And I search for "Furniture"

Then Products should be displayed
```

---

## Step Definitions

Acts as the bridge between Feature Files and Page Objects.

Responsibilities

- Execute business steps
- Call Page Object methods
- Perform validations

---

## Page Object Model

Every application screen is represented as a separate class.

Example:

- HomePage
- CategoriesPage
- SearchPage
- ProductPage
- CartPage

This improves:

- Readability
- Reusability
- Maintainability

---

## BasePage

Contains reusable methods such as

- click()
- type()
- getText()
- scrollToElement()
- waitForDisplayed()

All Page Objects inherit these common functionalities.

---

## Utilities

Reusable helper classes including

- Driver Management
- Configuration Reader
- Wait Utilities
- Screenshot Utility

---

## Driver Management

Responsible for

- Driver initialization
- Device capabilities
- Session management

Supports execution on

- Android Emulator
- Real Android Device

---

# Reporting

The framework integrates with **Allure Reporting** to provide:

- Test execution summary
- Passed / Failed tests
- Execution timeline
- Failure screenshots
- Detailed stack traces

Generate Report

```bash
allure generate allure-results --clean -o allure-report
```

Open Report

```bash
allure open allure-report
```

---

# Test Execution

Execute complete suite

```bash
npx wdio run wdio.conf.ts
```

Execute specific feature

```bash
npx wdio run wdio.conf.ts --spec ./features/ecommerce/purchase.feature
```

Execute tagged scenarios

```bash
npx wdio run wdio.conf.ts --cucumberOpts.tagExpression="@smoke"
```

---

# Assertions

Framework uses reusable assertions for validating

- Element Visibility
- Product Details
- Search Results
- Cart Validation
- Price Validation

---

# Screenshots

Screenshots are automatically captured during failures to simplify debugging.

---

# Jenkins Integration

Framework is CI/CD ready.

Pipeline Flow

```
Checkout Source

↓

Install Dependencies

↓

Start Appium

↓

Execute Tests

↓

Generate Allure Report

↓

Publish Results
```

---

# Design Decisions

### Why WebdriverIO?

- Excellent Appium integration
- TypeScript support
- Rich plugin ecosystem

### Why Cucumber?

- Business readable scenarios
- Easy collaboration
- BDD implementation

### Why Page Object Model?

- Centralized locators
- Reduced code duplication
- Easy maintenance

### Why TypeScript?

- Strong typing
- Better IDE support
- Compile-time validation

### Why Allure?

- Rich interactive reports
- Screenshots
- Historical execution data

---

# Key Features

- Modular Framework Design
- Page Object Model
- Reusable Utilities
- Driver Management
- Centralized Configuration
- Explicit Wait Strategy
- Screenshot Capture
- Allure Reporting
- Android Emulator Support
- Real Device Support
- Jenkins Ready

---

# Future Enhancements

- Parallel Test Execution
- iOS Support
- Data Driven Testing
- API Integration
- Docker Execution
- BrowserStack Integration
- GitHub Actions CI/CD

---

# Author

**Sujeetpal Singh**

QA Lead | Quality Engineering | Test Automation | Mobile Automation

GitHub: https://github.com/supersingh7

---
