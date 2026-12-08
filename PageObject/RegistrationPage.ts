import {Locator,Page} from '@playwright/test'

 export class RegistrationPage
{
    private page:Page
    private firstName:Locator
    private lastName:Locator
    private address:Locator
    private city:Locator
    private state:Locator
    private zipCode:Locator
    private phoneNumber:Locator
    private ssn:Locator
    private username:Locator
    private password:Locator
    private confirmPassword:Locator
    private registerButton:Locator

    constructor(page:Page)
    {
        this.page=page
        this.firstName=page.locator('[name="customer.firstName"]')
        this.lastName=page.locator('[name="customer.lastName"]')
        this.address=page.locator('[name="customer.address.street"]')
        this.city=page.locator('[name="customer.address.city"]')
        this.state=page.locator('[name="customer.address.state"]')
        this.zipCode=page.locator('[name="customer.address.zipCode"]')
        this.phoneNumber=page.locator('[name="customer.phoneNumber"]')
        this.ssn=page.locator('[name="customer.ssn"]')
        this.username=page.locator('[name="customer.username"]')
        this.password=page.locator('[name="customer.password"]')
        this.confirmPassword=page.locator('[name="repeatedPassword"]')
        this.registerButton=page.locator('input[value="Register"]')
    }
    async registerUser(
        fn:string,
        ln:string,
        city:string,
        state:string,
        zip:string,
        phone:string,
        ssn:string,
        un:string,
        pwd:string,
        cpwd:string
        
    )
    {
        await this.firstName.fill(fn)
        await this.lastName.fill(ln)
        await this.address.fill('123 Main St')
        await this.city.fill(city)
        await this.state.fill(state)
        await this.zipCode.fill(zip)
        await this.phoneNumber.fill(phone)
        await this.ssn.fill(ssn)
        await this.username.fill(un)
        await this.password.fill(pwd)
        await this.confirmPassword.fill(cpwd)
        await this.registerButton.click()
    }
    async clickonRegisterButton()
    {
        await this.registerButton.click()
    }
}