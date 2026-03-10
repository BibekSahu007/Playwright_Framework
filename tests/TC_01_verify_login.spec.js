import {test, expect} from "@playwright/test"
import LoginPage from "../PageObjectModel/LoginPage.page.js"
import commonData from "../DDT/commonData.json"

let url=commonData.url
let un= commonData.username
let pwd= commonData.password

test('Verify user login', async ({ page }) => {
const page1 = new LoginPage(page)
await page1.goto()

await page1.login(un,pwd)

await expect(page).toHaveURL(url)
})