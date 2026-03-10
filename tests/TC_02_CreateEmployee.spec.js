import {expect, test} from "@playwright/test"
import LoginPage from "../PageObjectModel/LoginPage.page.js"
import HomePage from "../PageObjectModel/HomePage.page.js"
import CreateEmployee from "../PageObjectModel/CreateEmployeePage.page.js"
import testScriptData from "../DDT/TestScriptData.json"
import commonData from "../DDT/commonData.json"
import EmployeePage from "../PageObjectModel/employeePage.page.js"
let url=commonData.url
let uname=commonData.username
let pwd=commonData.password
let bId= testScriptData.employee.bId + Math.floor(Math.random() * 1000)
let fname=testScriptData.employee.fname
let lname=testScriptData.employee.lname
let email=testScriptData.employee.email + Math.floor(Math.random() *100)+"@Gmail.com"
let phn=testScriptData.employee.phn

test("Admin Create Employee", async ({page}) => {
let p=new LoginPage(page)
let hp=new HomePage(page)
let cep=new CreateEmployee(page)
let ep=new EmployeePage(page)

await page.goto(url)
await p.login(uname, pwd)

await page.waitForSelector("(//span[contains(text(),'Employee')])[1]")
await hp.employeelink.click()
await hp.employeebtn.click()
await ep.createEmployeeBtn.click()

await cep.createMaleEmployee(bId, fname, lname, email, phn)

await expect(cep.emptext).toContainText(fname)
await cep.savebutton.click()
})