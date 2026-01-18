describe('Sauce Demo Login App', ()=>{
    it("Should be login with valid standard user ",async()=>{
        await browser.url('https://www.saucedemo.com/');
        await browser.maximizeWindow();
        const userNameInputBox = $('#user-name');
        const userPasswordInputBox = $('#password');
        const userLoginButton = $('#login-button');

        await userNameInputBox.setValue('standard_user');
        await userPasswordInputBox.setValue('secret_sauce');
        await userLoginButton.click();

        const productTitle = $('.title');
        await expect(productTitle).toBeDisplayed();

    })
})