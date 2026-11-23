import { test, expect } from '@playwright/test'

test.describe('Frontend', () => {
  test('preselects a destination from its card without displaying newsletter signup', async ({ page }) => {
    await page.goto('http://localhost:3000/programme')
    const link = page.getByRole('link', { name: /Tenez-moi au courant/ }).first()
    const href = await link.getAttribute('href')
    if (!href) throw new Error('Missing destination link')
    const destination = new URL(href, page.url()).searchParams.get('destination')
    await link.click()
    await expect(page.getByRole('combobox', { name: 'Destination' })).toHaveValue(destination ?? '')
    await expect(page.getByRole('button', { name: 'Tenez-moi au courant' })).toBeVisible()
    await expect(page.getByRole('checkbox', { name: /recevoir les actualités/ })).toHaveCount(0)
  })

  test('can go on homepage', async ({ page }) => {
    await page.goto('http://localhost:3000')

    await expect(page).toHaveTitle(/Nomad Padel Camp/)

    const heading = page.locator('h1').first()

    await expect(heading).toHaveText(/Soleil, Padel\s*& Aventure/)
  })
})
