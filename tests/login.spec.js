const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test.describe('Flujo de Autenticación', () => {
  let loginPage;


  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test('Login exitoso con credenciales válidas', async ({ page }) => {
    // Usamos las credenciales de prueba que provee la página
    await loginPage.login('standard_user', 'secret_sauce');
    
    // La aserción: validamos que la URL haya cambiado al inventario
    await expect(page).toHaveURL(/.*inventory/);
  });
});