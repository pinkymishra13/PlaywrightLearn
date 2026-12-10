import{type Locator,type Page}from"@playwright/test"
export class InternetLoginPage{
readonly page : Page;
readonly userNameInput:Locator;
readonly passwordInput:Locator;
readonly Loginbutton : Locator;

constructor(page:Page){
this.page = page;
this.userNameInput =page.locator('//input[@name="username"]')
this.passwordInput = page.locator('//input[@name="password"]')
this.Loginbutton  = page.locator('button[type="submit"]');
}
async goto(){
await this. page.goto('https://the-internet.herokuapp.com/login')
await this.userNameInput.fill('tomsmith')
await this.passwordInput.fill('SuperSecretPassword!')
await this.Loginbutton.click();


}

}




