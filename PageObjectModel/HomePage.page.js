import { PassThrough } from "node:stream"

export default class HomePage{
    constructor(page){
        this.employeelink= page.locator("(//span[contains(text(),'Employee')])[1]")
        this.employeebtn= page.locator("(//a[contains(text(),'Employee')])[1]")
        this.payrollLink=page.locator('#sidebar a').filter({ hasText: 'Payroll' })
        // this.payrollLink=page.getByRole("link",{name:'Payroll'})
        this.payrollBtn=page.locator("//a[@href='/payroll/view-contract/']")
        this.assertLink=page.locator("//a[@data-id='assetGenericNav']")
        this.assertAllocationBtn=page.getByRole("link",{name:'Request and Allocation'})
        this.projectLink=page.locator("//a[@data-id='projectGenericNav']")
        this.projectBtn=page.locator('//a[@href="/project/project-view/"]')
        this.taskBtn=page.locator("//a[@href='/project/task-all/']")
        this.performancelink=page.locator("//a[@data-id='pmsGenericNav']")
        this.objectiveBtn=page.locator("//a[@href='/pms/objective-list-view/']")
        this.helpDeskLink=page.locator("//a[@data-id='helpdeskGenericNav']")
        this.ticketBtn=page.locator("//a[@href='/helpdesk/ticket-view/']")
    }
    async toClickOnEmployee(){
        await this.employeelink.click()
        await this.employeebtn.click()
    }
}