import {test} from "@playwright/test"
import LoginPage from "../PageObjectModel/LoginPage.page.js"
import HomePage from "../PageObjectModel/HomePage.page.js"
import commonData from "../DDT/commonData.json"
import Objective from "../PageObjectModel/ObjectivePage.page.js"

let uname=commonData.username
let pwd=commonData.password
test("Employee performance review", async ({page}) => {
    let lp=new LoginPage(page)
    let hp=new HomePage(page)
    let op= new Objective(page)
     await lp.goto()
     await lp.login(uname, pwd)
     await page.waitForLoadState("domcontentloaded")
     await hp.performancelink.click()
     await hp.objectiveBtn.click()
     await op.toAssignProject()

})