export default class EmployeePage{
    constructor(page){
        this.createEmployeeBtn= page.locator("//a[@class='oh-btn oh-btn--secondary']")
        this.searchtextfield= page.locator("#employee-search")
        this.empNametext= page.locator("//span[@class='oh-kanban-card__title']")
        this.kebabMenu=page.locator("//button[@class='oh-btn oh-btn--transparent text-muted p-3']").first()
        this.editButton=page.locator("//a[text()='Edit']").first()
    }
}