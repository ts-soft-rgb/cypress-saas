// cypress/e2e/checkout/payment_flow.cy.js

describe('Payment Flow Tests', () => {

  beforeEach(() => {
    cy.fixture('users').then(users => {
      cy.login(users.standardUser.email, users.standardUser.password)
    })
    cy.visit('/shop')
    cy.addProductToCart('Laptop Pro X1')
    cy.visit('/checkout')
  })

  it('loads checkout page', () => {
    cy.get('[data-testid="checkout-title"]').should('be.visible')
    cy.get('[data-testid="order-summary"]').should('be.visible')
  })

  it('fills shipping details', () => {
    cy.get('#shipping-firstname').type('John')
    cy.get('#shipping-lastname').type('Doe')
    cy.get('#shipping-address').type('123 Main Street')
    cy.get('#shipping-city').type('New York')
    cy.get('#shipping-zip').type('10001')
    cy.get('[data-testid="continue-to-payment"]').click()
    cy.get('[data-testid="payment-section"]').should('be.visible')
  })

  it('applies discount code', () => {
    cy.get('[data-testid="continue-to-payment"]').click()
    cy.get('#promo-code').type('SAVE20')
    cy.get('#apply-promo').click()
    cy.get('.discount-amount').should('contain', '-$')
    cy.get('.discount-amount').invoke('text').should('match', /\-\$\d+/)
  })

  it('selects payment method', () => {
    cy.get('[data-testid="continue-to-payment"]').click()
    cy.get('[data-testid="payment-card"]').click()
    cy.get('[data-testid="payment-paypal"]').click()
    cy.get('[data-testid="payment-card"]').click()
    cy.get('#card-number').type('4111111111111111')
    cy.get('#card-expiry').type('12/26')
    cy.get('#card-cvv').type('123')
  })

  // Example of a known failing test with retry
  it('processes 3DS auth flow', { retries: 2 }, () => {
    cy.get('[data-testid="continue-to-payment"]').click()
    cy.get('#card-number').type('4000002500003155')  // 3DS card
    cy.get('#card-expiry').type('12/26')
    cy.get('#card-cvv').type('123')
    cy.get('[data-testid="place-order"]').click()
    cy.get('[data-testid="3ds-frame"]', { timeout: 10000 }).should('be.visible')
    cy.get('[data-testid="3ds-approve"]').click()
    cy.get('.order-confirmation').should('be.visible')
  })

  it('displays order confirmation', () => {
    cy.fillShippingAndPayment()
    cy.get('[data-testid="place-order"]').click()
    cy.get('.order-confirmation', { timeout: 15000 }).should('be.visible')
    cy.get('.order-number').invoke('text').should('match', /ORD-\d{6}/)
  })
})

describe('Order History Tests', () => {

  it('shows past orders in account', () => {
    cy.fixture('users').then(users => {
      cy.login(users.standardUser.email, users.standardUser.password)
    })
    cy.visit('/account/orders')
    cy.get('[data-testid="order-list"]').should('be.visible')
    cy.get('[data-testid="order-item"]').should('have.length.greaterThan', 0)
  })
})
