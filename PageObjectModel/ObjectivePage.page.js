export default class Objective{
    constructor(page){
        this.assignEmp=page.locator("//span[text()='yt ']/preceding-sibling::button/../../following-sibling::div[@class='oh-sticky-table__td oh-sticky-table__right']/descendant::a[1]")
        this.empname=page.locator("//input[@class='select2-search__field' and @tabindex='0' ]")
        this.saveBtn=page.locator("//button[@class='oh-btn oh-btn--secondary mt-2 mr-0 pl-4 pr-5 oh-btn--w-100-resp']")
    }
    async toAssignProject(){
        await this.assignEmp.click()
        await this.empname.click()
        await this.saveBtn.click()
    }
}