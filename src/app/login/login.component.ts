import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { UserService } from '../user.service';
import { RequestLoginData, ResponseData } from '../userdata.model';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
    selector: 'app-login',
    imports: [MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule, MatIconModule],
    templateUrl: './login.component.html',
    styleUrl: './login.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {
    loginService: UserService = inject(UserService);
    hide = signal(true);

    constructor(private router: Router, private matSnackBar: MatSnackBar) { }

    private _loginForm = new FormGroup({
        email: new FormControl(),
        password: new FormControl()
    });
    protected get loginForm() {
        return this._loginForm;
    }
    protected set loginForm(value) {
        this._loginForm = value;
    }

    clickEvent(event: MouseEvent) {
        this.hide.set(!this.hide());
        event.stopPropagation();
    }

    public async handleSubmitButton(): Promise<void> {
        const _email = this.loginForm.value.email;
        const _password = this.loginForm.value.password;

        if (this.checkInput(_email) && this.checkInput(_password)) {
            const response: ResponseData = await this.submitLogin(_email, _password);
            this.handleResponse(response);
        }
    }

    public checkInput(value: string): boolean {
        return value?.trim().length > 0;
    }

    private async submitLogin(_email: string, _password: string): Promise<ResponseData> {
        const loginData: RequestLoginData = new RequestLoginData(_email, _password);
        return await this.loginService.loginFetchRequest(loginData);
    }

    private handleResponse(response: ResponseData): void {
        if (response.statusCode === 200) {
            sessionStorage.setItem("Role", response.body.role);
            this.router.navigate(['/']);
        } else if (response.statusCode === 401) {
            this.matSnackBar.open('Foute login gegevens', 'Sluiten', { duration: 3000, verticalPosition: 'top' });
        } else if (response.statusCode === 500) {
            this.matSnackBar.open('Serverfout, kom later terug', 'Sluiten', { duration: 3000, verticalPosition: 'top' });
        } else {
            this.matSnackBar.open('Een onbekende error is ontstaan', 'Sluiten', { duration: 3000, verticalPosition: 'top' });
        }
    }
}