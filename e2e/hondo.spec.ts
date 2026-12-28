import { expect, test } from '@playwright/test';

test('la escena arranca sin errores y la página no se desborda', async ({ page }) => {
  const errores: string[] = [];
  page.on('pageerror', (e) => errores.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errores.push(m.text()));
  await page.goto('/');
  await expect(page.locator('html[data-escena-lista]')).toBeAttached();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Del lote');
  const [ancho, ventana] = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
  expect(ancho).toBeLessThanOrEqual(ventana);
  expect(errores).toEqual([]);
});

test('el grano elegido al inicio cambia la base de humedad de la lanza', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('radio', { name: 'Soja' }).check();
  await expect(page.locator('#lanza')).toContainText('arriba de la base (13,5)');
  await page.getByRole('button', { name: 'Sensor a 0,2 metros' }).click();
  await expect(page.locator('#lanza')).toContainText('abajo de la base (13,5)');
});

test('el control de días funciona con el teclado', async ({ page }) => {
  await page.goto('/');
  const dias = page.getByRole('slider');
  await dias.focus();
  await page.keyboard.press('End');
  await expect(dias).toHaveValue('30');
  await expect(page.locator('#calor')).toContainText('43 °C');
});

test('el agente responde y se puede reiniciar', async ({ page }) => {
  await page.goto('/');
  const charla = page.getByRole('log');
  await page.getByRole('button', { name: '¿Qué hago?' }).click();
  await expect(charla).toContainText('Miércoles a la mañana');
  await page.getByRole('button', { name: 'Agendalo' }).click();
  await expect(charla).toContainText('Agendado: miércoles');
  await page.getByRole('button', { name: 'Empezar de nuevo' }).click();
  await expect(charla).not.toContainText('Agendado');
});

test('se puede pausar la animación', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Pausar la animación' }).click();
  await expect(page.getByRole('button', { name: 'Reanudar la animación' })).toBeVisible();
});

test.describe('sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('se lee todo el contenido', async ({ page }) => {
    await page.goto('/');
    for (const t of ['Del lote', 'Sesenta metros', 'Una lanza,', 'Mirá crecer', 'El aviso llega', '1,60 metros', 'Lo que pasa adentro']) {
      await expect(page.getByRole('heading', { name: t })).toBeVisible();
    }
  });
});
