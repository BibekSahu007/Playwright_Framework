export default class Ticket{
constructor(page){
    this.page=page
    this.createBtn=page.locator("//button[@class='oh-btn oh-btn--secondary oh-btn--shadow']")
    this.title=page.locator("#id_title")
    this.ownerDD=page.locator("//span[@class='select2-selection select2-selection--single' and @aria-labelledby='select2-id_employee_id-container']")
    this.ownerDDTextfielf=page.locator("(//input[@class='select2-search__field' and @type='search'])[2]")
    this.desc=page.locator("//div[@class='note-editable']")
    this.ticketType=page.locator("//span[@aria-labelledby='select2-id_ticket_type-container']")
    this.itTicketOp=page.locator("(//input[@class='select2-search__field'])[2]")
    this.departmentOp=page.locator("(//input[@class='select2-search__field'])[2]")
    this.assignType=page.locator("//span[@aria-labelledby='select2-id_assigning_type-container']")
    this.assignto=page.locator("(//input[@class='select2-search__field'])[2]")
    this.forwardTo=page.locator("//span[@aria-labelledby='select2-id_raised_on-container']")
    this.forwardText=page.locator("(//input[@class='select2-search__field'])[2]")
    this.forwardans=page.locator("//li[text()='Sales Dept']")
    this.saveBtn=page.locator("(//button[@class='oh-btn oh-btn--secondary oh-btn--shadow' and @type='submit'])[1]")
}
async toCreateTicket(fname){
   await this.createBtn.click()
   await this.title.fill("errorr")
   await this.ownerDD.click()
   await this.ownerDDTextfielf.fill(fname)
   await this.ownerDDTextfielf.press('Enter')
   await this.desc.fill("solve ASAP")
   await this.ticketType.click()
   await this.itTicketOp.fill("it")
   await this.itTicketOp.press('Enter')
   await this.assignType.click()
   await this.departmentOp.fill("Department")
   await this.departmentOp.press('Enter')
   await this.page.waitForLoadState('load')
   await this.page.waitForLoadState('domcontentloaded')
   await this.forwardTo.click()
   await this.page.waitForTimeout(2000)
   await this.forwardTo.click()
   await this.forwardTo.click()
   
   let ans=await this.forwardans.textContent()
   await this.forwardText.fill(ans)
   await this.forwardText.press('Enter')
   await this.saveBtn.click()



    

}
}