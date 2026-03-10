export default class Project{
    constructor(page){
        this.createBtn=page.locator("//a[@class='oh-btn oh-btn--secondary ml-2']")
        this.nameTextfield=page.getByPlaceholder('Name',{exact:true})
        this.projectManagerTextfield=page.locator("(//input[@class='select2-search__field'])[3]")
        this.projectMemberTextfield=page.locator("(//input[@class='select2-search__field'])[4]")
        // this.projectManagerTextfield = page.getByRole('searchbox').first()
        // this.projectMemberTextfield = page.getByRole('searchbox').nth(1)
        this.upload=page.locator("#id_document")
        this.desc=page.locator("#id_description")
        this.saveBtn=page.locator("//button[@type='submit' and @class='oh-btn oh-btn--secondary mt-2 mr-0 pl-4 pr-5 oh-btn--w-100-resp']")
    }
    async toCrteateProject(fname){
        await this.createBtn.click()
        await this.nameTextfield.fill("Happy")

        await this.projectManagerTextfield.click()
        await this.projectManagerTextfield.fill(fname)
        await this.projectManagerTextfield.press('Enter')

        await this.projectMemberTextfield.click()
        await this.projectMemberTextfield.fill(fname)
        await this.projectMemberTextfield.press('Enter')
       
        await this.upload.setInputFiles('C:/Users/Bibek Sahu/OneDrive/Desktop/javaImpPrg.jpg')
        await this.desc.fill("happy testing")
        await this.saveBtn.click()

    }
}