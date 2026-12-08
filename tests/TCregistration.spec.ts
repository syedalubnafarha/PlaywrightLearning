import {test,expect} from '@playwright/test'
import {HomePage} from '../PageObject/HomePage'
import {RegistrationPage} from '../PageObject/RegistrationPage'

test('Registration',async({page})=>{

    const homePage= new HomePage(page)
    await homePage.goTO()
    await homePage.clickonRegister()

    const registrationpage = new RegistrationPage(page)
    await registrationpage.registerUser(
        's1','s2','New York','NY','10001','1234567890','123-45-6789','syeda123','password123','password123'
    
    )
    await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
})