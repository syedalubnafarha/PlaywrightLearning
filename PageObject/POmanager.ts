import {Page} from '@playwright/test'
import {HomePage} from './HomePage'
import {RegistrationPage} from './RegistrationPage'
import {LoginPage} from './LoginPage'

export class POManager
{
    private page: Page
    private homePage: HomePage
    private registrationPage: RegistrationPage
    private loginPage: LoginPage

    constructor(page: Page)
    {
        this.page = page
        this.homePage = new HomePage(this.page)
        this.registrationPage = new RegistrationPage(this.page)
        this.loginPage = new LoginPage(this.page)
    }
    getHomePage():HomePage
    {
        return this.homePage
    }
    getRegistrationPage():RegistrationPage
    {
        return this.registrationPage
    }
    getLoginPage():LoginPage
    {
        return this.loginPage
    }
}

