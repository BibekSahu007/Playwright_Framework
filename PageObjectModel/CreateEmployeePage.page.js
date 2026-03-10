export default class CreateEmployee{
    constructor(page){
        this.badgeId= page.locator("#id_badge_id")
        this.firstName= page.locator("#id_employee_first_name")
        this.lastName= page.locator("#id_employee_last_name")
        this.email= page.locator("#id_email")
        this.phone= page.locator("#id_phone")
        this.genderDD= page.locator("#select2-id_gender-container")
        this.savebutton= page.locator("//button[@type='submit']").first()

        this.emptext=page.locator("//h1[@class='oh-main__titlebar-title fw-bold mb-0']")
    }
    async createMaleEmployee(bId, fname, lname, email, phn){
       await this.badgeId.fill(bId)
       await this.firstName.fill(fname)
       await this.lastName.fill(lname)
       await this.email.fill(email)
       await this.phone.fill(phn)
        // this.genderDD.click()
        // await this.page.locator("//li[text()='Male']").click();
       await this.savebutton.click()
      
    //    await this.savebutton.click()
    //    return empname
    }
    async createFemaleEmployee(bId, fname, lname, email, phn){
        await this.badgeId.fill(bId)
        await this.firstName.fill(fname)
        await this.lastName.fill(lname)
        await this.email.fill(email)
        await this.phone.fill(phn)
       await  this.genderDD.click()
        await this.page.locator("//li[text()='Female']").click();
        await this.savebutton.click()
    }
}