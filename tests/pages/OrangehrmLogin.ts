import{type Locator,type Page}from "@playwright/test"

export class LoginPage{
readonly page : Page;
readonly usernameInput : Locator;
readonly PasswordInput : Locator;
readonly loginButton : Locator;

constructor (page:Page){
this.page =page;
this.usernameInput = page.locator('//input[@name="username"]')
this.PasswordInput = page.locator('//input[@name="password"]')
this.loginButton =page.locator('#app > div.orangehrm-login-layout > div > div.orangehrm-login-container > div > div.orangehrm-login-slot > div.orangehrm-login-form > form > div.oxd-form-actions.orangehrm-login-action > button')

}
async goto(){
await this. page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
}
async login(username:string ,password :string){
await  this.usernameInput.fill( 'Admin');
await this.PasswordInput.fill('admin123');
await this.loginButton.click();
}


}


















