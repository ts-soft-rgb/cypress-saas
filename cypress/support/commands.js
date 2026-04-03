// cypress/support/commands.js

// ── Auth ──────────────────────────────────────────────────────────────────────
Cypress.Commands.add('login', (email, password) => {
  cy.session([email, password], () => {
    cy.visit('/login')
    cy.get('#email').type(email)
    cy.get('#password').type(password)
    cy.get('[data-testid="login-btn"]').click()
    cy.url().should('include', '/dashboard')
  })
})

// ── Cart ──────────────────────────────────────────────────────────────────────
Cypress.Commands.add('addProductToCart', (productName) => {
  cy.contains('[data-testid="product-card"]', productName)
    .find('[data-testid="add-to-cart"]')
    .click()
  cy.get('[data-testid="cart-count"]').should('be.visible')
})

// ── Checkout shortcut ─────────────────────────────────────────────────────────
Cypress.Commands.add('fillShippingAndPayment', () => {
  cy.get('#shipping-firstname').type('John')
  cy.get('#shipping-lastname').type('Doe')
  cy.get('#shipping-address').type('123 Main St')
  cy.get('#shipping-city').type('New York')
  cy.get('#shipping-zip').type('10001')
  cy.get('[data-testid="continue-to-payment"]').click()
  cy.get('#card-number').type('4111111111111111')
  cy.get('#card-expiry').type('12/26')
  cy.get('#card-cvv').type('123')
})

// ── Accessibility check ───────────────────────────────────────────────────────
Cypress.Commands.add('checkA11y', (context, options) => {
  cy.injectAxe()
  cy.checkA11y(context, options, (violations) => {
    violations.forEach(v => {
      cy.log(`A11y violation: ${v.id} — ${v.description}`)
    })
  })
})
