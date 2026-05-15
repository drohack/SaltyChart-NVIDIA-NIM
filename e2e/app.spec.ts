import { test, expect } from '@playwright/test'

test.describe('SaltyChart', () => {
  test('homepage should load', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveURL('/')
  })

  test('should have a title', async ({ page }) => {
    await page.goto('/')
    const title = await page.title()
    expect(title).toBe('SaltyChart')
  })
})
