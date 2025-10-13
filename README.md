# VoucherCodesTest

# Overview:
This project is an end-to-end (E2E) framework built using Playwright and Typescript. It automates the search and validation workflows for VoucherCodes: https://www.vouchercodes.co.uk/ website.

## Features:
- Performs End-to-end automation test using playwright test runner
- Uses Page Object Model Structure
- Configurable timeouts, retries and slow motion for debugging
- Automatic screenshots, videos and HTML reports
- Supports positive and negative test scenarios 
- Supports CI/CD interaction with GitHub Actions


# Installation:
Install node.js (v18 or latest)


#### To check the version of node.js
- Open Terminal
node --version

Clone the Repository
- git clone https://github.com/aditisaraswat10/VoucherCodesTest.git

Navigate to the project
- cd name-of-your-repo


# Install Dependencies 
- npm install


Install Playwright browsers

- npx playwright install


# Running the Tests

To run the tests
- npx playwright test

Run tests with headed mode
- npx playwright test --headed 

Run tests via UI
- npx playwright test --ui


# Test Scenarios 
 POSITIVE TEST
  ###### test('Search For Local Restaurants')
 - Searches for restaurants in London for a given date and number of people
 - Verifies that the email voucher button appears 

 NEGATIVE TEST
  ###### test('Search For Local Restaurants-Negative Scenario')
 - Searches for restaurants in London for a given date and number of people
 - Uses a different combination of people and date 
 - Verifies that the email voucher button is not visible 


 # Test Report

After test execution, to open last HTML report
- npx playwright show-report my-report 


# Author
Aditi Saraswat 


