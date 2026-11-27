import { expect, test } from '@playwright/test'

test('Regra 1: mostra o campo "Buscar dúvida" acima da lista', async ({ page }) => {
  await page.goto('/')

  const campoBusca = page.getByLabel('Buscar dúvida')
  const primeiraDuvida = page.getByRole('button', { name: 'A escola paga para receber a feira?' })

  await expect(campoBusca).toBeVisible()
  await expect(primeiraDuvida).toBeVisible()

  const campoBox = await campoBusca.boundingBox()
  const duvidaBox = await primeiraDuvida.boundingBox()

  expect(campoBox).not.toBeNull()
  expect(duvidaBox).not.toBeNull()
  expect(campoBox.y).toBeLessThan(duvidaBox.y)
})

test('Regra 2: sem digitar, mostra todas as dúvidas e o contador completo', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByText('Mostrando 5 de 5 dúvidas')).toBeVisible()

  await expect(page.getByRole('button', { name: 'A escola paga para receber a feira?' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Os alunos são obrigados a comprar livros?' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Qual é a antecedência ideal para agendar a visita?' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Onde encontro a Palavras que Voam fora das escolas?' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Quais formas de pagamento são aceitas nas feiras?' })).toBeVisible()
})

test('Regra 3: filtra enquanto digita por texto da pergunta ou da resposta', async ({ page }) => {
  await page.goto('/')

  const campoBusca = page.getByLabel('Buscar dúvida')

  await campoBusca.fill('pix')
  await expect(page.getByText('Mostrando 1 de 5 dúvidas')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Quais formas de pagamento são aceitas nas feiras?' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'A escola paga para receber a feira?' })).not.toBeVisible()

  await campoBusca.fill('escola')
  await expect(page.getByText('Mostrando 2 de 5 dúvidas')).toBeVisible()
  await expect(page.getByRole('button', { name: 'A escola paga para receber a feira?' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Onde encontro a Palavras que Voam fora das escolas?' })).toBeVisible()
})

test('Regra 4: busca sem diferenciar maiúscula e minúscula', async ({ page }) => {
  await page.goto('/')

  const campoBusca = page.getByLabel('Buscar dúvida')

  await campoBusca.fill('ESCOLA')

  await expect(page.getByText('Mostrando 2 de 5 dúvidas')).toBeVisible()
  await expect(page.getByRole('button', { name: 'A escola paga para receber a feira?' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Onde encontro a Palavras que Voam fora das escolas?' })).toBeVisible()
})

test('Regra 5: busca ignorando acento', async ({ page }) => {
  await page.goto('/')

  const campoBusca = page.getByLabel('Buscar dúvida')

  await campoBusca.fill('antecedencia')

  await expect(page.getByText('Mostrando 1 de 5 dúvidas')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Qual é a antecedência ideal para agendar a visita?' })).toBeVisible()
})

test('Regra 6: busca ignorando espaços no início e no fim', async ({ page }) => {
  await page.goto('/')

  const campoBusca = page.getByLabel('Buscar dúvida')

  await campoBusca.fill('  pix  ')

  await expect(page.getByText('Mostrando 1 de 5 dúvidas')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Quais formas de pagamento são aceitas nas feiras?' })).toBeVisible()
})

test('Regra 7: atualiza o contador com a quantidade encontrada', async ({ page }) => {
  await page.goto('/')

  const campoBusca = page.getByLabel('Buscar dúvida')

  await campoBusca.fill('escola')
  await expect(page.getByText('Mostrando 2 de 5 dúvidas')).toBeVisible()

  await campoBusca.fill('pix')
  await expect(page.getByText('Mostrando 1 de 5 dúvidas')).toBeVisible()
})

test('Regra 8: quando não encontra nada, mostra mensagem e lista vazia', async ({ page }) => {
  await page.goto('/')

  await page.getByLabel('Buscar dúvida').fill('inexistente123')

  await expect(page.getByText('Mostrando 0 de 5 dúvidas')).toBeVisible()
  await expect(page.getByText('Nenhuma dúvida encontrada')).toBeVisible()
  await expect(page.getByRole('button', { name: 'A escola paga para receber a feira?' })).toHaveCount(0)
})

test('Regra 9: com texto digitado, mostra "Limpar busca" e limpa ao clicar', async ({ page }) => {
  await page.goto('/')

  const campoBusca = page.getByLabel('Buscar dúvida')
  const botaoLimparBusca = page.getByRole('button', { name: 'Limpar busca' })

  await campoBusca.fill('pix')

  await expect(botaoLimparBusca).toBeVisible()
  await botaoLimparBusca.click()

  await expect(campoBusca).toHaveValue('')
  await expect(page.getByText('Mostrando 5 de 5 dúvidas')).toBeVisible()
  await expect(page.getByRole('button', { name: 'A escola paga para receber a feira?' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Os alunos são obrigados a comprar livros?' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Qual é a antecedência ideal para agendar a visita?' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Onde encontro a Palavras que Voam fora das escolas?' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Quais formas de pagamento são aceitas nas feiras?' })).toBeVisible()
})

test('Regra 10: sem texto digitado, não mostra o botão "Limpar busca"', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('button', { name: 'Limpar busca' })).toHaveCount(0)
})
