import {expect} from '@playwright/test'
import {POManager} from '../PageObject/POmanager'
import {HomePage} from '../PageObject/HomePage'
import {RegistrationPage} from '../PageObject/RegistrationPage'
import{customtest as test} from '../fixture/testfixture'

test('Login', async ({ page, testdataForregistration }) => {
    const poManager = new POManager(page)
    const homePage = poManager.getHomePage()
    await homePage.goTO()
    await homePage.clickonRegister()

    const loginpage=poManager.getLoginPage()
    await loginpage.loginToApp(testdataForregistration.username,testdataForregistration.password)
    
 })