const { test, expect } = require('@playwright/test')

// Run against the same production preview as the SiteProof suite.
test.use({ baseURL: 'http://127.0.0.1:5177' })

test('FlowDesk models only the selected share of intake time and resets locally', async ({ page }) => {
  await page.goto('/ghl-project/flowdesk-support-ticketing-automation')
  const estimate = page.locator('.fd-estimate')
  const result = estimate.locator('output')
  await expect(result).toContainText('4 h available per day')
  await expect(result).toContainText('5 h of admin work today → 1 h remaining')
  const daily = estimate.getByRole('slider', { name: 'Daily requests' })
  const minutes = estimate.getByRole('slider', { name: 'Minutes per request' })
  const share = estimate.getByRole('slider', { name: 'Share of admin time avoided' })
  await daily.fill('25')
  await minutes.fill('5')
  await share.fill('60')
  await expect(result).toContainText('1 h 15 min available per day')
  await expect(result).toContainText('50 min remaining')
  await share.press('Home')
  await expect(result).toContainText('0 min available per day')
  await share.press('End')
  await expect(result).toContainText('2 h 5 min available per day')
  await daily.fill('0')
  await expect(result).toContainText('0 min remaining')
  await estimate.getByRole('button', { name: 'Reset example' }).click()
  await expect(result).toContainText('4 h available per day')
})

test('a project inquiry takes priority over the saved selected-work position', async ({ page }) => {
  await page.goto('/')
  await page.locator('.studio-explore-btn').click()
  await page.locator('.studio-tile-supportflow').click()
  await page.locator('.sf-hero .sf-cta').click()
  await expect(page).toHaveURL(/\/#contact$/)
  await expect(page.locator('#contact-title')).toBeInViewport()
})

test('Velora appears once in search and remains discoverable in both categories', async ({ page }) => {
  await page.goto('/work')
  await page.getByRole('searchbox').fill('Velora')
  const results = page.locator('.studio-archive-row')
  for (const category of ['All work', 'Funnels', 'GoHighLevel & CRM']) {
    await page.getByRole('button', { name: category, exact: true }).click()
    await expect(results).toHaveCount(1)
    await expect(results.locator('a')).toHaveAttribute('href', '/ghl-project/velora-aesthetics-crm-automation')
  }
})

test('the sticky header leaves screenshot tools usable on phones', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/ghl-project/flowdesk-support-ticketing-automation')
  const inventory = page.getByRole('button', { name: 'Inspect the GoHighLevel workflow inventory' })
  await inventory.scrollIntoViewIfNeeded()
  await inventory.click()
  const viewer = page.getByRole('dialog', { name: /Evidence viewer/ })
  await viewer.getByRole('button', { name: 'Zoom in' }).click()
  await expect(viewer).toContainText('125%')
  await viewer.getByRole('button', { name: 'Close image viewer' }).click()
  await expect(viewer).toBeHidden()
})

test('the FlowDesk entrance stays within phone widths with motion enabled', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 568 })
    await page.goto('/ghl-project/flowdesk-support-ticketing-automation')
    await expect(page.locator('.fd-hero-visual')).toHaveClass(/portfolio-motion-item/)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    await page.locator('.fd-estimate').scrollIntoViewIfNeeded()
    await expect(page.locator('.fd-story-spotlight')).toHaveClass(/portfolio-motion-visible/)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
  }
})
