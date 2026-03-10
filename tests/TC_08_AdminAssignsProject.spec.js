import {test} from "@playwright/test"
import LoginPage from "../PageObjectModel/LoginPage.page.js"
import HomePage from "../PageObjectModel/HomePage.page.js"
import commonData from "../DDT/commonData.json"
import Task from "../PageObjectModel/TaskPage.page.js"
import TestScriptData from "../DDT/TestScriptData.json"

let uname=commonData.username
let pwd=commonData.password
let fname=TestScriptData.employee.fname
test("Admin assigns employee to project", async ({page}) => {
    let lp=new LoginPage(page)
    let hp=new HomePage(page)
    let tp=new Task(page)
    await lp.goto()
     await lp.login(uname, pwd)
     await page.waitForLoadState("domcontentloaded")
     await hp.projectLink.click()
     await hp.taskBtn.click()

     await tp.toCreateTask(fname)




})