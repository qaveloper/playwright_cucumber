import { Given, When, Then, Before, After } from "@cucumber/cucumber"
import { chromium, Browser, BrowserContext, Page } from "playwright"
import { LoginPage } from "../pages/LoginPage"
import credentials from "../data/credentials.json"
import { assertLoginSuccess, assertLoginFailure } from "../helpers/assertions"

let browser: Browser
let context: BrowserContext
let page: Page
let loginPage: LoginPage

Before(async () => {
  browser = await chromium.launch({
    headless: false,
    slowMo: 300
  })
  
  // Creamos el contexto explícitamente
  context = await browser.newContext()

  // La página sale del context
  page = await context.newPage()

  loginPage = new LoginPage(page)
})

After(async () => {
  await context.close()
  await browser.close()
})
   
Given("que estoy en la pagina de login", async () => {
  await loginPage.goto()
})

// ================== WHEN ==================
When("ingreso credenciales validas", async () => {
  await loginPage.fillUsername(credentials.valid.username)
  await loginPage.enterPassword(credentials.valid.password)
  await loginPage.submit()
})

When("ingreso credenciales invalidas", async () => {
  await loginPage.fillUsername(credentials.invalid.username)
  await loginPage.enterPassword(credentials.invalid.password)
  await loginPage.submit()
})


// ================== THEN ==================
Then("el login debe ser exitoso", async () => {
  await assertLoginSuccess(loginPage)
  await page.waitForTimeout(3000)

})

Then("el login debe fallar", async () => {
  await assertLoginFailure(loginPage)
  await page.waitForTimeout(3000)

})