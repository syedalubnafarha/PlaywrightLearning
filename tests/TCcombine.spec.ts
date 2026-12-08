import {expect} from '@playwright/test'
import {POManager} from '../PageObject/POmanager'
import {HomePage} from '../PageObject/HomePage'
import {RegistrationPage} from '../PageObject/RegistrationPage'
import{customtest as test} from '../fixture/testfixture'

test('@sanityRegistration', async ({ page, testdataForregistration }) => {
    const poManager = new POManager(page)
    const homePage = poManager.getHomePage()
    await homePage.goTO()
    await homePage.clickonRegister()

    const registrationpage = poManager.getRegistrationPage()
    await registrationpage.registerUser(
        testdataForregistration.firstname,
        testdataForregistration.lastname,
        testdataForregistration.city,
        testdataForregistration.state,
        testdataForregistration.zipCode,
        testdataForregistration.phoneNumber,
        testdataForregistration.ssn,
        testdataForregistration.username,
        testdataForregistration.password,
        testdataForregistration.confirmPassword
    )
  //  await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
})



test('@regressionLogin', async ({ page, testdataForregistration }) => {
    const poManager = new POManager(page)
    const homePage = poManager.getHomePage()
    await homePage.goTO()
    await homePage.clickonRegister()

    const loginpage=poManager.getLoginPage()
    await loginpage.loginToApp(testdataForregistration.username,testdataForregistration.password)
    
 })