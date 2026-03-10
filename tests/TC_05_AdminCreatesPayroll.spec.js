import {expect, test} from "@playwright/test"
import LoginPage from "../PageObjectModel/LoginPage.page.js"
import HomePage from "../PageObjectModel/HomePage.page.js"
import commonData from "../DDT/commonData.json"
import ContactPage from "../PageObjectModel/contactPage.page.js"
import testScriptData from "../DDT/TestScriptData.json"
import Payroll from "../PageObjectModel/PayrollPage.page.js"


let uname=commonData.username
let pwd=commonData.password
let dd=testScriptData.payroll.dd
let con=testScriptData.payroll.contact
let empname= testScriptData.payroll.employeeName
let amount= testScriptData.payroll.amount
test("admin Create Payroll", async ({page}) => {
    let lp=new LoginPage(page)
    let hp=new HomePage(page)
    let cp= new ContactPage(page)
    let pp=new Payroll(page)
    await lp.goto()
    await lp.login(uname, pwd)

    await page.waitForLoadState("domcontentloaded")
    await hp.payrollLink.click()
    await hp.payrollBtn.click()

    await pp.createContact.click()
    await cp.toCreatePayroll(dd, con, empname, amount)

})
