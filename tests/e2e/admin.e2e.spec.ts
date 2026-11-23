import { test, expect, Page } from '@playwright/test'
import { login } from '../helpers/login'
import { seedTestUser, cleanupTestUser, testUser } from '../helpers/seedUser'

test.describe('Admin Panel', () => {
  let page: Page

  test.beforeAll(async ({ browser }) => {
    await seedTestUser()

    const context = await browser.newContext()
    page = await context.newPage()

    await login({ page, user: testUser })
  })

  test.afterAll(async () => {
    await cleanupTestUser()
  })

  test('can navigate to dashboard', async () => {
    await page.goto('http://localhost:3000/admin')
    await expect(page).toHaveURL('http://localhost:3000/admin')
    const dashboardArtifact = page.locator('.nomad-admin').getByRole('link', { name: /^Pages du site/ })
    await expect(dashboardArtifact).toBeVisible()
  })

  test('can edit page content via the page tabs', async () => {
    await page.locator('.nomad-admin').getByRole('link', { name: /^Pages du site/ }).click()
    await page.getByRole('button', { name: 'Accueil', exact: true }).click()
    await expect(page.getByText('Bannière d’accueil', { exact: true })).toBeVisible()
    await page.getByRole('button', { name: 'Le concept', exact: true }).click()
    await expect(page.getByText('Bannière du concept', { exact: true })).toBeVisible()
    await expect(page.getByText('Photo de la bannière', { exact: true })).toBeVisible()
  })

  test('can navigate to list view', async () => {
    await page.goto('http://localhost:3000/admin/collections/users')
    await expect(page).toHaveURL(url => url.pathname === '/admin/collections/users')
    const listViewArtifact = page.getByRole('heading', { name: 'Utilisateurs', exact: true })
    await expect(listViewArtifact).toBeVisible()
  })

  test('can navigate to edit view', async () => {
    await page.goto('http://localhost:3000/admin/collections/users/create')
    await expect(page).toHaveURL(/\/admin\/collections\/users\/[a-zA-Z0-9-_]+/)
    const editViewArtifact = page.locator('input[name="email"]')
    await expect(editViewArtifact).toBeVisible()
  })
})
