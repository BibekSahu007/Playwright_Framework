export default class CreateAssert{
    constructor(page){
        this.createAllocationBtn=page.locator("//a[@class='oh-btn oh-btn--secondary-outline']")
        this.assignToDD=page.locator("//span[@id='select2-id_assigned_to_employee_id-container']/following-sibling::span")
        this.assignToTextfield=page.locator("//input[@class='select2-search__field']")
        this.assertDD=page.locator("//span[@id='select2-id_asset_id-container']")
        this.assetTextfield=page.locator("//input[@class='select2-search__field']")
        this.upload=page.locator('#id_assign_images')
        this.saveBtn=page.locator("//button[@type='submit']")
    }
     async toCreateAssert(fname){
      await  this.createAllocationBtn.click()
      await  this.assignToDD.click()
      await  this.assignToTextfield.fill(fname)
      await  this.assignToTextfield.press("Enter")
      await  this.assertDD.click()
      await  this.assetTextfield.fill("Honda")
      await  this.upload.setInputFiles('C:/Users/Bibek Sahu/OneDrive/Desktop/javaImpPrg.jpg')
      await  this.saveBtn.click()
    }
}