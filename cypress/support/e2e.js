// ***********************************************************
// This file is processed and loaded automatically before test files
// ***********************************************************

// Import commands.js
import './commands'

// Disable uncaught exception handling for Twitter widget errors
Cypress.on('uncaught:exception', (err, runnable) => {
  // Twitter widget may throw errors that we don't control
  if (err.message.includes('twitter') || err.message.includes('twttr')) {
    return false
  }
  // Let other errors fail the test
  return true
})