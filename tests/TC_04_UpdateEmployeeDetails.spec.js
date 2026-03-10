import {expect, test} from "@playwright/test"
import LoginPage from "../PageObjectModel/LoginPage.page.js"
import EmployeePage from "../PageObjectModel/employeePage.page.js"
import testScriptData from "../DDT/TestScriptData.json"
import commonData from "../DDT/commonData.json"
import HomePage from "../PageObjectModel/HomePage.page.js"
import CreateEmployee from "../PageObjectModel/CreateEmployeePage.page.js"
test("Employee exixt", async ({page}) => {
  let lp=new LoginPage(page)
  await lp.goto()  
  let uname=commonData.username
  let pwd=commonData.password
  lp.login(uname, pwd)
  let ep=new EmployeePage(page)
  let hp=new HomePage(page)
  let cep=new CreateEmployee(page)
  await page.waitForLoadState('domcontentloaded')
//   await page.waitForSelector("(//span[contains(text(),'Employee')])[1]")
await page.waitForTimeout(2000)
  await hp.employeelink.click()
  await hp.employeebtn.click()

  let fname=testScriptData.employee.fname
  await ep.searchtextfield.fill(fname)
  await ep.searchtextfield.press('Enter')

  await page.mouse.click(1000,1234)

  await ep.kebabMenu.click()
  await ep.editButton.click()

  await page.waitForLoadState('domcontentloaded')

  await cep.phone.fill("9876567891")
  await cep.savebutton.click()

  await page.waitForSelector("#id_phone")
  
  await expect(cep.phone).toHaveValue("9876567891")

})