import BasePage from "./BasePage";
import PermissionsPage from "./PermissionsPage";

class LoginPage extends BasePage {

    get txtEmail() {
        return $('id=login_email_field');
    }

    get txtPassword() {
        return $('id=login_password_field');
    }

    get btnLogin() {
        return $('id=login_submit_button');
    }

    async login(email: string, password: string) {

        await this.type(this.txtEmail, email);

        await this.type(this.txtPassword, password);

        await this.click(this.btnLogin);

    }
}

export default new LoginPage();