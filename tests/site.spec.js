import { test, expect } from '@playwright/test'

test('as seis páginas institucionais abrem pela navegação', async ({ page }) => {
  const routeExpect = expect.configure({ timeout: 30_000 })
  const routes = [
    ['/', 'A Itália, em voz baixa.'],
    ['/sobre', 'Uma mesa.'],
    ['/cardapio', 'secondo stagione.'],
    ['/experiencia', 'faz parte da receita.'],
    ['/reservas', 'um lugar para você.'],
    ['/contato', 'à nossa mesa.'],
  ]
  for (const [path, heading] of routes) {
    await page.goto(path, { waitUntil: 'domcontentloaded' })
    await routeExpect(page.locator('main')).toContainText(heading)
  }
})

test('categorias do cardápio trocam a lista de pratos', async ({ page }) => {
  await page.goto('/cardapio', { waitUntil: 'commit' })
  await expect(page.getByRole('tabpanel')).toContainText('Burrata e pomodori')
  await page.getByRole('option', { name: /Primi piatti/ }).click()
  await expect(page.getByRole('tabpanel')).toContainText('Tagliatelle al ragù')
  await expect(page.getByRole('tabpanel')).not.toContainText('Burrata e pomodori')
})

test('reserva exige os dados e informa como habilitar o WhatsApp', async ({ page }) => {
  await page.goto('/reservas', { waitUntil: 'commit' })
  await page.getByLabel('Seu nome').fill('Ana Souza')
  await page.locator('input[name="date"]').fill('2027-01-15')
  await page.locator('select[name="time"]').selectOption('20:00')
  await page.getByRole('button', { name: 'Solicitar reserva' }).click()
  await expect(page.getByRole('status')).toContainText('configure o número do restaurante')
})

test('menu móvel abre e navega para o cardápio', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/', { waitUntil: 'commit' })
  const toggle = page.getByRole('button', { name: 'Abrir menu' })
  await expect(toggle).toBeVisible()
  await toggle.click()
  await page.getByRole('navigation', { name: 'Navegação principal' }).getByRole('link', { name: 'Cardápio' }).click()
  await expect(page).toHaveURL(/\/cardapio$/)
  await expect(page.locator('main')).toContainText('secondo stagione.')
})

test('abertura revela o nome e expande a fotografia durante a rolagem', async ({ page }) => {
  await page.goto('/', { waitUntil: 'commit' })
  await expect(page.locator('.split-parent')).toContainText('Sottovoce')
  const frame = page.locator('.scroll-expand__frame')
  const before = await frame.evaluate(element => element.style.clipPath)
  await page.evaluate(() => window.scrollTo({ top: 300, behavior: 'instant' }))
  await expect.poll(() => frame.evaluate(element => element.style.clipPath)).not.toBe(before)
})

test('botão de reserva responde ao cursor com Magnet', async ({ page }) => {
  await page.goto('/', { waitUntil: 'commit' })
  const magnet = page.locator('.reserve-magnet')
  await magnet.scrollIntoViewIfNeeded()
  const box = await magnet.boundingBox()
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await expect(magnet).toHaveAttribute('data-magnet-active', '')
})

test('pratos têm mais detalhes e resposta visual ao passar o cursor', async ({ page }) => {
  await page.goto('/cardapio', { waitUntil: 'commit' })
  await expect(page.locator('main')).toContainText('secondo stagione.')
  await expect(page.locator('.dish')).toHaveCount(8)
  const title = page.locator('.dish-title h2').first()
  await title.hover()
  await expect.poll(() => title.evaluate(element => getComputedStyle(element).transform)).not.toBe('none')
})

test('experiência mostra duas fotos ao lado do texto', async ({ page }) => {
  await page.goto('/experiencia', { waitUntil: 'commit' })
  const photos = page.locator('.experience-photo-pair img')
  await expect(photos).toHaveCount(2)
  await expect(page.locator('.experience-caption')).toBeVisible()
  for (const photo of await photos.all()) {
    await expect.poll(() => photo.evaluate(image => image.naturalWidth)).toBeGreaterThan(0)
  }
})

test('botões principais recebem movimento sutil no hover', async ({ page }) => {
  await page.goto('/', { waitUntil: 'commit' })
  const button = page.locator('.interactive-hover-button').first()
  await button.scrollIntoViewIfNeeded()
  await button.hover()
  await expect.poll(() => button.evaluate(element => getComputedStyle(element).transform)).not.toBe('none')
})


test('a página inicial conduz o visitante por história, sabores, ambiente e reserva', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await expect(page.getByRole('link', { name: /Conheça nossa história/ }).first()).toHaveAttribute('href', '/sobre')
  await expect(page.locator('.home-experience')).toContainText('A noite também')
  await expect(page.locator('.home-experience').getByRole('link')).toHaveAttribute('href', '/experiencia')
  await expect(page.locator('.home-reserve').getByRole('button', { name: /Faça sua reserva/ })).toBeVisible()
  await expect(page.locator('.home-reserve').getByRole('link', { name: /Conheça o ambiente/ })).toHaveAttribute('href', '/experiencia')
})

test('Instagram tem um link visualmente identificável no rodapé e no contato', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const footerInstagram = page.locator('.instagram-link--footer')
  await expect(footerInstagram).toHaveAttribute('href', 'https://www.instagram.com/sottovoce.cucina/')
  await page.goto('/contato', { waitUntil: 'domcontentloaded' })
  await expect(page.locator('.instagram-link--contact')).toContainText('@sottovoce.cucina')
})
