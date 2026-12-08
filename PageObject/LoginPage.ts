import { Page, Locator } from '@playwright/test'
export class LoginPage{

    private page:Page
    private username:Locator
    private password:Locator 
    private LoginButton:Locator

    constructor(page:Page)
    {
        this.page=page
        this.username=page.locator("//input[@name='username']")
        this.password=page.locator("//input[@name='password']")
        this.LoginButton=page.getByRole('button', { name: 'Log In' })

    }
    async loginToApp(username:string,password:string)
    {
        await this.username.fill(username)
        await this.password.fill(password)
        await this.LoginButton.click()  
    }    

}