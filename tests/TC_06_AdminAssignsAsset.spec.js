import {expect, test} from "@playwright/test"
import LoginPage from "../PageObjectModel/LoginPage.page.js"
import HomePage from "../PageObjectModel/HomePage.page.js"
import commonData from "../DDT/commonData.json"
import CreateAssert from "../PageObjectModel/AssertPage.page.js"
import TestScriptData from "../DDT/TestScriptData.json"

let uname=commonData.username
let pwd=commonData.password
let fname= TestScriptData.employee.fname
test("Admin assigns asset to employee", async ({page}) => {
    let lp=new LoginPage(page)
    let hp=new HomePage(page)
    let cap= new CreateAssert(page)

     await lp.goto()
     await lp.login(uname, pwd)
     await page.waitForLoadState("domcontentloaded")
     await hp.assertLink.click()
     await hp.assertAllocationBtn.click()

     await cap.toCreateAssert(fname)
     


})