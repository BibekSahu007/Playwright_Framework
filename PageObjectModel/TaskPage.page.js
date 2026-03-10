export default class Task{
    constructor(page){
        this.createBtn=page.locator("//a[@class='oh-btn oh-btn--secondary ml-2']")
        this.titleTextfield=page.locator("#id_title")
        this.projectTextfield=page.locator("//span[@aria-labelledby='select2-id_project-container']")
        this.projecttextPass=page.locator("//input[@aria-controls='select2-id_project-results']")
        this.projectStage=page.locator("//span[@aria-labelledby='select2-project_stage-container']")
        this.stage=page.locator("//input[@aria-controls='select2-project_stage-results']")
        this.taskManagerDD=page.locator("(//input[@class='select2-search__field'])[4]")
        this.taskMemberDD=page.locator("(//input[@class='select2-search__field'])[5]")
        this.desc=page.locator("#id_description")
        this.saveBtn=page.locator("//button[@type='submit' and @class='oh-btn oh-btn--secondary mt-2 mr-0 pl-4 pr-5 oh-btn--w-100-resp']")
    }
    // async toCreateTask(uname){
    //     await this.createBtn.click()
    //     await this.titleTextfield.fill("Testing")
    //     await this.projectTextfield.click()
    //     await this.projecttextPass.click()
    //     await this.projecttextPass.fill("Happy")
    //     await this.projectTextfield.press('Enter')
    //     await this.projectStage.click()
    //     await this.stage.fill("todo")
    //     await this.stage.press('Enter')
    //     await this.taskManagerDD.click()
    //     await this.taskManagerDD.fill(uname)
    //     await this.taskManagerDD.press('Enter')

    //     await this.taskMemberDD.click()
    //     await this.taskMemberDD.fill(uname)
    //     await this.taskMemberDD.press('Enter')
    //     await this.desc.fill("happy testing")
    //     await this.saveBtn.click()

    // }
    async toCreateTask(fname){

    await this.createBtn.click()
    await this.titleTextfield.fill("Testing")

    await this.projectTextfield.click()
    await this.projecttextPass.fill("Happy")
    await this.projecttextPass.press('Enter')

    await this.projectStage.click()
    await this.stage.fill("todo")
    await this.stage.press('Enter')

    await this.taskManagerDD.fill(fname)
    await this.taskManagerDD.press('Enter')

    await this.taskMemberDD.fill(fname)
    await this.taskMemberDD.press('Enter')

    await this.desc.fill("happy testing")
    await this.saveBtn.click()
}
}