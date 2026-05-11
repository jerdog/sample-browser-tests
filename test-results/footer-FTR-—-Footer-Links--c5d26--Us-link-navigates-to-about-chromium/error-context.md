# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: footer.spec.ts >> FTR — Footer Links >> FTR-03: About Us link navigates to /about
- Location: tests/e2e/footer.spec.ts:17:7

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 404
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e3]:
      - link "TechStore home" [ref=e4] [cursor=pointer]:
        - /url: /
        - text: TechStore
      - navigation "Main navigation" [ref=e5]:
        - list [ref=e6]:
          - listitem [ref=e7]:
            - link "Laptops" [ref=e8] [cursor=pointer]:
              - /url: /products?category=laptops
          - listitem [ref=e9]:
            - link "Desktops" [ref=e10] [cursor=pointer]:
              - /url: /products?category=desktops
          - listitem [ref=e11]:
            - link "Accessories" [ref=e12] [cursor=pointer]:
              - /url: /products?category=accessories
          - listitem [ref=e13]:
            - link "Monitors" [ref=e14] [cursor=pointer]:
              - /url: /products?category=monitors
      - link "Cart, 0 items" [ref=e16] [cursor=pointer]:
        - /url: /cart
        - generic [ref=e17]: 🛒
  - main [ref=e18]:
    - generic [ref=e20]:
      - heading "404" [level=1] [ref=e21]
      - heading "This page could not be found." [level=2] [ref=e23]
  - contentinfo [ref=e24]:
    - generic [ref=e25]:
      - generic [ref=e26]:
        - paragraph [ref=e27]: TechStore
        - paragraph [ref=e28]: Premium electronics with expert support and fast, free shipping on orders over $500.
      - generic [ref=e29]:
        - paragraph [ref=e30]: Shop
        - list [ref=e31]:
          - listitem [ref=e32]:
            - link "Laptops" [ref=e33] [cursor=pointer]:
              - /url: /products?category=laptops
          - listitem [ref=e34]:
            - link "Desktops" [ref=e35] [cursor=pointer]:
              - /url: /products?category=desktops
          - listitem [ref=e36]:
            - link "Accessories" [ref=e37] [cursor=pointer]:
              - /url: /products?category=accessories
      - generic [ref=e38]:
        - paragraph [ref=e39]: Company
        - list [ref=e40]:
          - listitem [ref=e41]:
            - link "About Us" [ref=e42] [cursor=pointer]:
              - /url: /about
          - listitem [ref=e43]:
            - link "Contact" [ref=e44] [cursor=pointer]:
              - /url: /contact
          - listitem [ref=e45]:
            - link "Careers" [ref=e46] [cursor=pointer]:
              - /url: /careers
      - generic [ref=e47]:
        - paragraph [ref=e48]: Support
        - list [ref=e49]:
          - listitem [ref=e50]:
            - link "Shipping Policy" [ref=e51] [cursor=pointer]:
              - /url: /shipping
          - listitem [ref=e52]:
            - link "Returns" [ref=e53] [cursor=pointer]:
              - /url: /returns
          - listitem [ref=e54]:
            - link "Privacy Policy" [ref=e55] [cursor=pointer]:
              - /url: /privacy
    - generic [ref=e56]:
      - generic [ref=e57]: © 2026 TechStore Inc. All rights reserved.
      - generic [ref=e58]: Built with Next.js
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'
  2  | 
  3  | test.describe('FTR — Footer Links', () => {
  4  |   test.beforeEach(async ({ page }) => {
  5  |     await page.goto('/')
  6  |   })
  7  | 
  8  |   test('FTR-01: footer renders with store name', async ({ page }) => {
  9  |     await expect(page.getByRole('contentinfo')).toContainText('TechStore')
  10 |   })
  11 | 
  12 |   test('FTR-02: footer copyright year is current', async ({ page }) => {
  13 |     const year = new Date().getFullYear().toString()
  14 |     await expect(page.getByRole('contentinfo')).toContainText(year)
  15 |   })
  16 | 
  17 |   test('FTR-03: About Us link navigates to /about', async ({ page }) => {
  18 |     // WILL FAIL — Bug #8: /about page does not exist, returns 404.
  19 |     await page.getByRole('link', { name: /about us/i }).click()
  20 |     await expect(page).toHaveURL('/about')
  21 |     const response = await page.request.get('/about')
> 22 |     expect(response.status()).toBe(200)
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  23 |   })
  24 | 
  25 |   test('FTR-04: footer shop links navigate to correct category pages', async ({ page }) => {
  26 |     await page.getByRole('contentinfo')
  27 |       .getByRole('link', { name: /^laptops$/i })
  28 |       .click()
  29 |     await expect(page).toHaveURL(/category=laptops/)
  30 |   })
  31 | 
  32 |   test('FTR-05: Privacy Policy link is present in footer', async ({ page }) => {
  33 |     await expect(
  34 |       page.getByRole('contentinfo').getByRole('link', { name: /privacy policy/i })
  35 |     ).toBeVisible()
  36 |   })
  37 | })
  38 | 
```