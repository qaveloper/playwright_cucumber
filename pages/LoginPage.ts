import { Page } from "@playwright/test";
import  urls from '../data/urls.json';

export class LoginPage{
    private page : Page;

    private usernameInput = '#username';
    private passwordInput = '#password';
    private submitButton = '#submit';
    private failureMessage = '#error';
    private successMessage = 'p.has-text-align-center strong'
    
    constructor(page: Page){
        this.page = page;
    }

    async goto(){
        await this.page.goto(urls.login);
    }

    async fillUsername(usernameInput: string){
        await this.page.fill(this.usernameInput, usernameInput);
    }

    async enterPassword(passwordInput: string){
        await this.page.fill(this.passwordInput, passwordInput);  
    }    

    async submit(){
        await this.page.click(this.submitButton);
    }

    async getFailureMessage(){
        return this.page.locator(this.failureMessage).innerText();
    }

    async getSucessMessage(){
        return this.page.locator(this.successMessage).innerText();
    }
}