const { test: base, expect, chromium } = require('@playwright/test')
const { resolve } = require('node:path')
const { mkdirSync, writeFileSync } = require('node:fs')
const url = 'http://127.0.0.1:5177'
const shots = resolve('docs/siteproof/screenshots')
mkdirSync(shots, { recursive: true })
const test = base.extend({
  audit: [
    async ({ context }, use, testInfo) => {
      const errors = [],
        bad = [],
        api = []
      context.on('page', (p) => {
        p.on('pageerror', (e) => errors.push(e.message))
        p.on('console', (m) => {
          if (m.type() === 'error') bad.push(m.text())
        })
        p.on('request', (r) => {
          if (/(?:localhost|127\.0\.0\.1):(?:4200|5180|8000)/.test(r.url()))
            api.push(r.url())
        })
      })
      await context.route(
        /(?:localhost|127\.0\.0\.1):(?:4200|5180|8000)/,
        (r) => r.abort(),
      )
      await use()
      await testInfo.attach('audit', {
        body: JSON.stringify({ errors, bad, api }),
        contentType: 'application/json',
      })
      expect(errors).toEqual([])
      expect(api, 'Portfolio must not call local SiteProof servers').toEqual([])
      expect(bad, 'Browser console errors').toEqual([])
    },
    { auto: true },
  ],
})
async function open(page) {
  await page.goto(url + '/project/siteproof', { waitUntil: 'domcontentloaded' })
  await expect(page.locator('.sp-case h1')).toContainText('verified')
}
async function shot(page, name, browserName) {
  if (browserName === 'chromium') {
    await page.screenshot({ path: resolve(shots, name + '.png') })
  }
}
async function imgReady(img) {
  await img.scrollIntoViewIfNeeded()
  await expect
    .poll(() => img.evaluate((e) => e.complete && e.naturalWidth > 0))
    .toBe(true)
}
test('Actual portal gallery: every captured view loads and opens its full image', async ({
  page,
  browserName,
}) => {
  await open(page)
  await page.waitForTimeout(650)
  await shot(page, '01-desktop-hero', browserName)
  const galleries = page.locator('.sp-gallery')
  for (let g = 0; g < 2; g++) {
    const gallery = galleries.nth(g),
      buttons = gallery.locator('.sp-view-selector button')
    for (let i = 0; i < (await buttons.count()); i++) {
      await buttons.nth(i).click()
      await expect(buttons.nth(i)).toHaveAttribute('aria-pressed', 'true')
      await imgReady(gallery.locator('img'))
    }
  }
  const [popup] = await Promise.all([
    page.waitForEvent('popup'),
    galleries.first().locator('figure a').click(),
  ])
  await popup.waitForLoadState()
  expect(popup.url()).toContain('/projects/siteproof/')
  await popup.close()
  await galleries.first().scrollIntoViewIfNeeded()
  await shot(page, '02-management-gallery', browserName)
})
test('Plan: selection, filters, empty state, pointer and keyboard pan, zoom and reset', async ({
  page,
  browserName,
}) => {
  await open(page)
  const section = page.locator('#sp-plan')
  await section.scrollIntoViewIfNeeded()
  await section
    .getByRole('button', { name: 'Select Bedroom trim scuff', exact: true })
    .focus()
  await page.keyboard.press('Enter')
  await expect(section.locator('.sp-finding h3')).toHaveText(
    'Bedroom trim scuff',
  )
  await section.getByRole('combobox', { name: /Severity/ }).selectOption('high')
  await expect(section.locator('svg g[role=button]')).toHaveCount(1)
  await expect(section.locator('.sp-finding')).toContainText('Kitchen')
  await section
    .getByRole('combobox', { name: /Status/ })
    .selectOption('verified')
  await expect(
    section.getByRole('heading', { name: 'No matching findings' }),
  ).toBeVisible()
  await section.getByRole('combobox', { name: /Severity/ }).selectOption('all')
  await expect(section.locator('svg g[role=button]')).toHaveCount(1)
  await section.getByRole('combobox', { name: /Status/ }).selectOption('all')
  await section
    .getByRole('button', {
      name: 'Select Cold-water coupling leak',
      exact: true,
    })
    .click()
  await section.getByRole('button', { name: 'Zoom in floor plan' }).click()
  await expect(section.getByLabel('Floor plan zoom')).toHaveText('120%')
  await section.getByRole('button', { name: 'Zoom out floor plan' }).click()
  const svg = section.locator('svg'),
    layer = section.getByTestId('plan-layer')
  await svg.focus()
  await page.keyboard.press('ArrowRight')
  await expect(layer).toHaveAttribute('transform', /translate\(20 0\)/)
  await svg.scrollIntoViewIfNeeded()
  const b = await svg.boundingBox()
  await page.mouse.move(b.x + b.width * 0.1, b.y + b.height * 0.1)
  await page.mouse.down()
  await page.mouse.move(b.x + b.width * 0.1 + 30, b.y + b.height * 0.1 + 20, {
    steps: 5,
  })
  await page.mouse.up()
  expect(await layer.getAttribute('transform')).not.toBe(
    'translate(20 0) scale(1)',
  )
  await section.getByRole('button', { name: 'Reset plan', exact: true }).click()
  await expect(layer).toHaveAttribute('transform', 'translate(0 0) scale(1)')
  await section
    .getByText('Inspect illustrative evidence', { exact: true })
    .click()
  await imgReady(section.locator('.sp-finding img'))
  await expect(section.locator('.sp-finding')).toContainText(
    'Engineer requests',
  )
  await section.scrollIntoViewIfNeeded()
  await shot(page, '03-interactive-plan', browserName)
})
test('Readiness, architecture and engineering disclosure interactions', async ({
  page,
  browserName,
}) => {
  await open(page)
  const s = page.locator('#sp-turnover'),
    result = s.getByRole('status')
  await s.scrollIntoViewIfNeeded()
  await expect(result).toContainText('Inspection required')
  await s.getByLabel('Required inspection completed').check()
  await expect(result).toContainText('Ready for turnover')
  await s.getByLabel('Unresolved blocking defects', { exact: true }).fill('2')
  await expect(result).toContainText('Repairs outstanding')
  await s.getByLabel('Unresolved blocking defects', { exact: true }).fill('0')
  await s
    .getByLabel('Unresolved non-blocking observations', { exact: true })
    .fill('7')
  await expect(result).toContainText('Ready for turnover')
  await expect(result).toContainText('7 non-blocking')
  await s.getByRole('button', { name: 'Reset readiness' }).click()
  await expect(result).toContainText('Inspection required')
  await shot(page, '04-readiness-simulator', browserName)
  const a = page.locator('#sp-architecture')
  for (const name of [
    'Angular Management',
    'Vue Field',
    'FastAPI REST API',
    'SQLite Database',
    'Evidence Storage',
  ]) {
    await a.getByRole('button', { name: new RegExp(name) }).click()
    await expect(a.locator('h3')).toHaveText(name)
  }
  await expect(a).toContainText('polling and refresh, not WebSockets')
  const engineering = page.locator('#sp-engineering')
  const summaries = engineering.locator('summary')
  expect(await summaries.count()).toBe(15)
  for (let i = 0; i < (await summaries.count()); i++) {
    await summaries.nth(i).click()
    await expect(summaries.nth(i).locator('..')).toHaveAttribute('open', '')
    await summaries.nth(i).click()
  }
})
test('Workflow: twelve stages, both scenarios, screenshots, transport and expanded diagram', async ({
  page,
  browserName,
}) => {
  await open(page)
  const wf = page.locator('.wf-explorer')
  await wf.scrollIntoViewIfNeeded()
  await expect(wf.locator('[data-flow-node]')).toHaveCount(12)
  for (let i = 1; i <= 12; i++) {
    await wf.locator(`[data-flow-node="${i}"]`).focus()
    await page.keyboard.press('Enter')
    await expect(wf.locator('.wf-stage-media img')).toHaveAttribute(
      'alt',
      /Actual SiteProof application:/,
    )
    await imgReady(wf.locator('.wf-stage-media img'))
  }
  await wf.getByRole('combobox', { name: /Scenario/ }).selectOption('approval')
  await expect(wf.locator('.wf-detail')).toContainText('Step 1 of 11')
  await wf.getByRole('button', { name: 'Next step', exact: true }).click()
  await expect(wf.locator('.wf-detail')).toContainText('Step 2 of 11')
  await wf.getByRole('button', { name: 'Previous step', exact: true }).click()
  await wf.getByRole('button', { name: 'Play', exact: true }).click()
  await expect(
    wf.getByRole('button', { name: 'Pause', exact: true }),
  ).toBeVisible()
  await wf.getByRole('button', { name: 'Pause', exact: true }).click()
  await wf.getByRole('button', { name: 'Restart scenario' }).click()
  await wf.getByRole('button', { name: 'Expand diagram' }).click()
  const dialog = page.getByRole('dialog', {
    name: 'SiteProof expanded workflow explorer',
  })
  await expect(dialog).toBeVisible()
  await dialog.getByRole('button', { name: 'Zoom in', exact: true }).click()
  await page.keyboard.press('Escape')
  await expect(dialog).not.toBeVisible()
  await wf.scrollIntoViewIfNeeded()
  await shot(page, '05-workflow-explorer', browserName)
})
test('Project archive, technology filters, navigation and existing project regression', async ({
  page,
}) => {
  await page.goto(url + '/work?category=development', {
    waitUntil: 'domcontentloaded',
  })
  await page
    .getByRole('combobox', { name: 'Filter by technology' })
    .selectOption('Angular')
  await expect(page.locator('.studio-archive-row')).toHaveCount(1)
  await expect(page.locator('.studio-archive-row')).toContainText('SiteProof')
  await page
    .getByRole('combobox', { name: 'Filter by technology' })
    .selectOption('Vue.js')
  await expect(page.locator('.studio-archive-row')).toHaveCount(1)
  await page
    .getByRole('link')
    .filter({
      has: page.getByRole('heading', { name: 'SiteProof', exact: true }),
    })
    .click()
  await expect(page.locator('.sp-case')).toBeVisible()
  await page
    .getByRole('navigation', { name: 'SiteProof page sections' })
    .getByRole('link', { name: 'Floor plan', exact: true })
    .click()
  await expect(page).toHaveURL(/#sp-plan/)
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(0)
  await page.goto(url + '/projects/siteproof', {
    waitUntil: 'domcontentloaded',
  })
  await expect(page.locator('.sp-case')).toBeVisible()
  for (const path of [
    '/',
    '/project/pengpeng-ai-expense-tracker',
    '/project/iparcel-hrms',
    '/project/lakbay-3d-philippines-tourism-map',
    '/project/campusflow-learning-management-system',
    '/project/leadsense-ai',
    '/project/supportflow',
    '/project/dentalflow-ai',
    '/ghl-project/flowdesk-support-ticketing-automation',
    '/ghl-project/velora-aesthetics-crm-automation',
    '/ghl-project/csquared-crm-sales-automation',
    '/ghl-project/camera-rental-booking-automation',
    '/ghl-project/b2b-agency-sales-pipeline',
    '/funnel/aura-skin-studio',
    '/funnel/forme-coaching',
  ]) {
    await page.goto(url + path, { waitUntil: 'domcontentloaded' })
    await expect(page.locator('h1').first()).toBeVisible()
    await expect(
      page.getByText('Project not found.', { exact: true }),
    ).toHaveCount(0)
  }
})
test('Responsive geometry and reduced motion across desktop, tablet and mobile', async ({
  page,
  browserName,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const [width, height] of [
    [1920, 1080],
    [1440, 900],
    [1024, 768],
    [768, 1024],
    [390, 844],
    [320, 568],
  ]) {
    await page.setViewportSize({ width, height })
    await open(page)
    await page.waitForTimeout(200)
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      ),
    ).toBeLessThanOrEqual(1)
    await shot(page, `hero-${width}x${height}`, browserName)
    for (const id of [
      'sp-workflow',
      'sp-plan',
      'sp-turnover',
      'sp-architecture',
      'sp-engineering',
    ]) {
      await page.locator('#' + id).scrollIntoViewIfNeeded()
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        ),
        id + ' horizontal overflow',
      ).toBeLessThanOrEqual(1)
    }
    if (width === 390) {
      await page.locator('#sp-plan').scrollIntoViewIfNeeded()
      await shot(page, '06-mobile-plan', browserName)
      await page.locator('#sp-workflow').scrollIntoViewIfNeeded()
      await page
        .locator('.wf-explorer')
        .getByRole('button', { name: 'Next step', exact: true })
        .click()
      await expect(page.locator('.wf-detail')).toContainText('Step 2 of 16')
      await shot(page, '07-mobile-workflow', browserName)
      await page.locator('#sp-turnover').scrollIntoViewIfNeeded()
      await page.getByLabel('Required inspection completed').check()
      await expect(page.locator('.sp-readiness-result')).toContainText(
        'Ready for turnover',
      )
      await shot(page, '08-mobile-readiness', browserName)
      await page.locator('#sp-architecture').scrollIntoViewIfNeeded()
      await shot(page, '09-mobile-architecture', browserName)
    }
  }
})
test('Actual native Chromium zoom 90, 100 and 125 percent', async ({
  browserName,
}) => {
  test.skip(
    browserName !== 'chromium',
    'Native tab zoom uses Chromium extension API. Layout matrix covers all engines.',
  )
  const extension = resolve('.local/zoom-extension')
  mkdirSync(extension, { recursive: true })
  writeFileSync(
    resolve(extension, 'manifest.json'),
    JSON.stringify({
      manifest_version: 3,
      name: 'Portfolio native zoom checks',
      version: '1.0',
      permissions: ['tabs'],
      host_permissions: [url + '/*'],
      background: { service_worker: 'background.js' },
    }),
  )
  writeFileSync(
    resolve(extension, 'background.js'),
    'chrome.runtime.onInstalled.addListener(()=>{});',
  )
  const context = await chromium.launchPersistentContext('', {
    channel: 'chromium',
    headless: true,
    viewport: null,
    ignoreDefaultArgs: ['--disable-extensions'],
    args: [
      '--window-size=1440,1000',
      `--disable-extensions-except=${extension}`,
      `--load-extension=${extension}`,
    ],
  })
  try {
    const worker =
        context.serviceWorkers()[0] ||
        (await context.waitForEvent('serviceworker', { timeout: 45000 })),
      page = await context.newPage()
    await page.goto(url + '/project/siteproof', {
      waitUntil: 'domcontentloaded',
    })
    const base = await page.evaluate(() => devicePixelRatio),
      results = []
    for (const factor of [0.9, 1, 1.25]) {
      await worker.evaluate(
        async ({ url, factor }) => {
          const tabs = await chrome.tabs.query({ url: url + '/*' })
          await chrome.tabs.setZoom(tabs[0].id, factor)
        },
        { url, factor },
      )
      await expect
        .poll(() => page.evaluate(() => devicePixelRatio))
        .toBeCloseTo(base * factor, 1)
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        ),
      ).toBeLessThanOrEqual(1)
      await page.locator('#sp-turnover').scrollIntoViewIfNeeded()
      await page.getByLabel('Required inspection completed').check()
      await expect(page.locator('.sp-readiness-result')).toContainText(
        'Ready for turnover',
      )
      await page.getByRole('button', { name: 'Reset readiness' }).click()
      results.push({
        factor,
        ...(await page.evaluate(() => ({
          width: innerWidth,
          height: innerHeight,
          dpr: devicePixelRatio,
        }))),
      })
    }
    writeFileSync(
      resolve('docs/siteproof/native-zoom.json'),
      JSON.stringify(results, null, 2),
    )
  } finally {
    await context.close()
  }
})
