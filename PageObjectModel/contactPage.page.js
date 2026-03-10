export default class ContactPage{
    constructor(page){
        this.statusDD=page.locator("#id_contract_status")
        this.contactTestfield=page.locator("#id_contract_name")
        this.employeeDD=page.locator("#select2-id_employee_id-container")
        this.basicSalary=page.locator("#id_wage")
        this.employeeSearchFiled=page.getByRole('searchbox')
        this.savebtn=page.locator("//button[@type='submit']")
       }

       async toCreatePayroll(dd, con, empname, amount){
        await this.statusDD.selectOption({value:dd})
        // await this.contactTestfield.click()
        await this.contactTestfield.fill(con)
        await this.employeeDD.click()
        await this.employeeSearchFiled.fill(empname)
        await this.employeeDD.press('Enter')
        await this.basicSalary.fill(amount)
        await this.savebtn.click()

        
       }
}