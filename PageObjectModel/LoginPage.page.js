export default class LoginPage {

constructor(page){
this.page = page
this.username = page.locator('#username')
this.password = page.locator('#password')
this.loginButton = page.locator("//button[@type='submit']")
}
async goto(){
await this.page.goto('https://v1.demo.horilla.com/login/')
}
async login(user, pass){
await this.username.fill(user)
await this.password.fill(pass)
await this.loginButton.click()
}

}