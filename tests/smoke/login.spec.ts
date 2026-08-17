import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';  
import getTestData from '../../utils/testdata';

test.describe('Login Tests', () => {
    test('User added successfully', async ({ page }) => {

    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    //await loginPage.login('testuser', 'password123');

    const users = getTestData('users.json');
    await loginPage.login(
    users.validUser.username,
    users.validUser.password
    );

    await expect(page).toHaveURL('/dashboard/');
    });

});