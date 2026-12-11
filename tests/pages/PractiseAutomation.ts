
import{type Locator, type Page}from "@playwright/test"

export class PractiseAutomation {
readonly page :Page;
readonly usernameInput : Locator;
readonly passwordInput : Locator;
readonly submit  :Locator

constructor(page:Page){
this.page = page
this.usernameInput = page.locator('//input[@name="username"]')
this.passwordInput = page.locator('//input[@name="password"]')
this.submit =   page.locator('//button[@id="submit"]')

}

async goto(){
await this.page.goto('https://practicetestautomation.com/practice-test-login/')
await this.usernameInput.fill('student')
await this.passwordInput.fill('Password123')
await this.submit.click()
}



}