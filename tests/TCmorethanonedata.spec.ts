import {test,expect} from '@playwright/test'
import {HomePage} from '../PageObject/HomePage'
import {RegistrationPage} from '../PageObject/RegistrationPage'
import testData from '../Utils/data.json'

//This is for more than one data test in json file 


testData.forEach(data =>
    {
test(`Registration from JSON File`,async({page})=>{

    const homePage= new HomePage(page)
    await homePage.goTO()
    await homePage.clickonRegister()

    const registrationpage = new RegistrationPage(page)
    await registrationpage.registerUser(
        data.firstname,data.lastname,data.city,data.state,data.zipCode,data.phoneNumber,data.ssn,data.username,data.password,data.confirmPassword
    
    )
    await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
})

})