import {expect, test} from "@playwright/test"
import LoginPage from "../PageObjectModel/LoginPage.page.js"
import EmployeePage from "../PageObjectModel/employeePage.page.js"
import testScriptData from "../DDT/TestScriptData.json"
import commonData from "../DDT/commonData.json"
import HomePage from "../PageObjectModel/HomePage.page.js"

let uname=commonData.username
let pwd=commonData.password
let fname=testScriptData.employee.fname

test("Employee exixt", async ({page}) => {
  let lp=new LoginPage(page)
  await lp.goto()  
  
  lp.login(uname, pwd)
  let ep=new EmployeePage(page)
  let hp=new HomePage(page)

  await page.waitForSelector("(//span[contains(text(),'Employee')])[1]")
  await hp.employeelink.click()
  await hp.employeebtn.click()

  await ep.searchtextfield.fill(fname)
  await ep.searchtextfield.press('Enter')
  await page.waitForTimeout(3000)

  let emp=await ep.empNametext.first()
  
  await expect (emp).toContainText(fname)
})