import { Locator, Page } from '@playwright/test'

export class HomePage {
    private page: Page
    private register: Locator


    constructor(page: Page) {
        this.page = page
        this.register = page.getByRole('link', { name: 'Register' })
    }

    async goTO() {
        await this.page.goto('https://parabank.parasoft.com/parabank/index.htm')

    }

    async clickonRegister() {
        await this.register.click()
    }
}