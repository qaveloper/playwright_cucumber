import {test} from '../fixtures/testFixtures.ts';
import credentials from '../data/credentials.json';
import { assertLoginFailure, assertLoginSuccess } from '../helpers/assertions.ts';

test.describe('Login Tests',() => {
    
    test('Login valido', async ({loginPage}) => {
        await loginPage.goto();
        await loginPage.fillUsername(credentials.valid.username);
        await loginPage.enterPassword(credentials.valid.password);
        await loginPage.submit();

        await assertLoginSuccess(loginPage);
    })

    test('Login invalido', async ({loginPage}) => {
        await loginPage.goto();
        await loginPage.fillUsername(credentials.invalid.username);
        await loginPage.enterPassword(credentials.invalid.password);
        await loginPage.submit();

        await assertLoginFailure(loginPage);
    })
});