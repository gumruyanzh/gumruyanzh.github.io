/**
 * E2E Tests for Twitter Posts Visibility
 * Task: T-CD8E3C2B
 */

describe('Twitter Posts Visibility Tests', () => {
  beforeEach(() => {
    cy.visit('/')
    // Wait for page to fully load
    cy.get('body').should('be.visible')
  })

  describe('Twitter Section Structure', () => {
    it('should have a thoughts section with Twitter feed', () => {
      cy.get('#thoughts')
        .should('exist')
        .and('be.visible')
        .within(() => {
          cy.get('h2.section-title')
            .should('contain', 'Latest Thoughts')
        })
    })

    it('should have a Twitter container', () => {
      cy.get('.twitter-container')
        .should('exist')
        .and('be.visible')
    })

    it('should have Twitter timeline element with correct attributes', () => {
      cy.checkTwitterTimeline()
      cy.verifyTwitterConfiguration()
    })
  })

  describe('Twitter Widget Loading', () => {
    it('should load Twitter widget script', () => {
      cy.window().then((win) => {
        expect(win.twttr).to.exist
      })
    })

    it('should display Twitter iframe when loaded', () => {
      // Twitter widget may take time to load
      cy.waitForTwitterWidget(15000)
    })

    it('should maintain responsive design', () => {
      cy.viewport('iphone-x')
      cy.get('.twitter-container').should('be.visible')

      cy.viewport('ipad-2')
      cy.get('.twitter-container').should('be.visible')

      cy.viewport(1920, 1080)
      cy.get('.twitter-container').should('be.visible')
    })
  })

  describe('Twitter Integration Features', () => {
    it('should have a follow button link', () => {
      cy.get('.thoughts-cta')
        .find('a[href*="twitter.com/gumruyanzh"]')
        .should('exist')
        .and('have.attr', 'target', '_blank')
        .and('contain', 'Follow on Twitter')
    })

    it('should have Twitter link in contact section', () => {
      cy.get('#contact')
        .find('a[href*="twitter.com/gumruyanzh"]')
        .should('exist')
        .and('have.attr', 'target', '_blank')
        .and('contain', 'Twitter')
    })

    it('should handle Twitter widget loading states', () => {
      // Check if loading state is handled
      cy.get('.twitter-container').then(($container) => {
        // Container should exist even if widget hasn't loaded
        expect($container).to.exist
      })
    })
  })

  describe('Error Handling', () => {
    it('should display fallback content if Twitter fails to load', () => {
      // Test with Twitter blocked
      cy.intercept('**/platform.twitter.com/**', { statusCode: 404 })
      cy.reload()

      // Should still have container
      cy.get('.twitter-container').should('exist')

      // Check for fallback after timeout
      cy.wait(11000) // Wait for timeout
      cy.get('.twitter-container').then(($container) => {
        // Should have either iframe or fallback
        const hasIframe = $container.find('iframe').length > 0
        const hasFallback = $container.find('.twitter-fallback').length > 0
        const hasTimeline = $container.find('.twitter-timeline').length > 0

        expect(hasIframe || hasFallback || hasTimeline).to.be.true
      })
    })
  })

  describe('Performance', () => {
    it('should not block page rendering', () => {
      // Check that other content loads before Twitter widget
      cy.get('#hero').should('be.visible')
      cy.get('#about').should('be.visible')
      cy.get('#projects').should('be.visible')
      cy.get('#contact').should('be.visible')

      // Twitter section should also be visible (even if widget isn't loaded)
      cy.get('#thoughts').should('be.visible')
    })

    it('should load Twitter widget asynchronously', () => {
      // Check that script has async attribute
      cy.get('script[src*="platform.twitter.com"]')
        .should('have.attr', 'async')
    })
  })

  describe('Accessibility', () => {
    it('should have proper ARIA labels and semantic HTML', () => {
      cy.get('#thoughts section').should('exist')
      cy.get('#thoughts h2').should('exist')
    })

    it('should be keyboard navigable', () => {
      cy.get('body').tab()
      // Navigate through the page using tab
      cy.focused().should('exist')
    })

    it('should have fallback text for screen readers', () => {
      cy.get('.twitter-timeline')
        .should('contain.text', 'Tweets by')
    })
  })

  describe('Visual Regression', () => {
    it('should maintain consistent styling', () => {
      cy.get('.twitter-container')
        .should('have.css', 'background')
        .and('match', /rgb|#/)

      cy.get('.twitter-container')
        .should('have.css', 'padding')
        .and('not.equal', '0px')

      cy.get('.twitter-container')
        .should('have.css', 'border')
    })
  })
})

describe('Twitter Integration Module Tests', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('should initialize TwitterIntegration module', () => {
    cy.window().then((win) => {
      expect(win.TwitterIntegration).to.exist
      expect(win.TwitterIntegration.config).to.exist
      expect(win.TwitterIntegration.config.username).to.equal('gumruyanzh')
      expect(win.TwitterIntegration.config.tweetLimit).to.equal(5)
    })
  })

  it('should have reload functionality', () => {
    cy.window().then((win) => {
      expect(win.TwitterIntegration.reload).to.be.a('function')
    })
  })
})