import { test, expect } from '@playwright/test';

interface RegistrationData {
    firstname: string;
    lastname: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    phoneNumber: string;
    ssn: string;
    username: string;
    password: string;
    confirmPassword: string;

}
interface CustomFixtures {
    testdataForregistration: RegistrationData;
}
export const customtest = test.extend<CustomFixtures>({
    testdataForregistration: async ({}, use) => {
        await use({
            firstname: "Tester1",
            lastname: "QA2",
            address: "Ind",
            city: "Hyd",
            state: "TG2",
            zipCode: "12345678",
            phoneNumber: "1234567890",
            ssn: "1234567890",
            username: "Testers",
            password: "Testers",
            confirmPassword: "Testers",

        });
    }
});
export { expect };