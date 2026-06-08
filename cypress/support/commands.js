// ***********************************************
// Custom commands for testing Twitter integration
// ***********************************************

Cypress.Commands.add('waitForTwitterWidget', (timeout = 10000) => {
  cy.get('.twitter-container', { timeout })
    .find('iframe', { timeout })
    .should('exist')
    .and('be.visible')
})

Cypress.Commands.add('checkTwitterTimeline', () => {
  cy.get('.twitter-timeline')
    .should('exist')
    .and('have.attr', 'href')
    .and('include', 'gumruyanzh')
})

Cypress.Commands.add('verifyTwitterConfiguration', () => {
  cy.get('.twitter-timeline').then(($element) => {
    expect($element.attr('data-theme')).to.equal('light')
    expect($element.attr('data-tweet-limit')).to.equal('5')
    expect($element.attr('data-chrome')).to.include('noheader')
    expect($element.attr('data-chrome')).to.include('nofooter')
    expect($element.attr('data-chrome')).to.include('noborders')
  })
})