import {test} from "@playwright/test"
import LoginPage from "../PageObjectModel/LoginPage.page.js"
import HomePage from "../PageObjectModel/HomePage.page.js"
import commonData from "../DDT/commonData.json"
import TestScriptData from "../DDT/TestScriptData.json"
import Ticket from "../PageObjectModel/ticketPage.page.js"

let uname=commonData.username
let pwd=commonData.password
let fname=TestScriptData.employee.fname
test("Admin creates a Help Desk ticket", async ({page}) => {
    let lp=new LoginPage(page)
    let hp=new HomePage(page)
    let tp=new Ticket(page)
    await lp.goto()
     await lp.login(uname, pwd)
     await page.waitForLoadState("domcontentloaded")
     await hp.helpDeskLink.click()
     await hp.ticketBtn.click()

     await tp.toCreateTicket(fname)

})