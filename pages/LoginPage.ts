import { Page } from '@playwright/test';    

export class LoginPage {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    private username = '#username';
    private password = '#password';
    private loginButton = '#loginButton';

    async navigate() {
                await this.page.goto('/');
    }

    async enterUsername( username: string) {
        await this.page.locator(this.username).fill(username);
    }

    async enterPassword(password: string) {
        await this.page.locator(this.password).fill(password);
    }   

    async clickLogin() {
        await this.page.locator(this.loginButton).click();
    }

    async login(username: string, password: string) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }
}