import{type Locator, type Page}from"@playwright/test"
export class WebAutomations{
readonly page : Page
readonly username : Locator
readonly password : Locator
readonly  Login  : Locator



constructor(page:Page){
this.page = page 
this.username = page.locator('//input[@name="ctl00$MainContent$username"]')
this.password = page.locator('//input[@name="ctl00$MainContent$password"]')
this.Login = page.locator ('//input[@name="ctl00$MainContent$login_button"]')


}
async goto(){
await this.page.goto('http://secure.smartbearsoftware.com/samples/TestComplete11/WebOrders/Login.aspx')
}
async webLogin(username:string, password:string){
await this.username.fill('Tester')
await this.password.fill('test')
await this.Login.click()
}
}