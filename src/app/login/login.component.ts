import { ChangeDetectionStrategy, Component, inject, signal, WritableSignal } from "@angular/core";
import { FormControl, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { UserService } from "../user.service";
import { RequestLoginData, ResponseLoginData } from "../logindata.model";
import { Router } from "@angular/router";
import { MatSnackBar } from "@angular/material/snack-bar";

@Component({
    selector: "app-login",
    imports: [MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule, MatIconModule],
    templateUrl: "./login.component.html",
    styleUrl: "./login.component.scss",
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {
    private loginService: UserService = inject(UserService);
    public hide: WritableSignal<boolean> = signal(true);

    public constructor(
        private router: Router,
        private matSnackBar: MatSnackBar
    ) { }

    private _loginForm: FormGroup<{ email: FormControl; password: FormControl; }> = new FormGroup<{ email: FormControl; password: FormControl; }>({
        email: new FormControl(),
        password: new FormControl()
    });

    /**
     * Gets the login form.
     * @returns The form group used for logging in.
     * @author Finn Tigchelaar
     */
    public get loginForm(): FormGroup<{ email: FormControl; password: FormControl; }> {
        return this._loginForm;
    }

    /**
     * Sets the login form.
     * @author Finn Tigchelaar
     */
    private set loginForm(value) {
        this._loginForm = value;
    }

    /**
     * Toggles whether to hide or show the password.
     * @param event The mouse event of clicking  the button
     * @author Finn Tigchelaar
     */
    public clickEvent(event: MouseEvent): void {
        this.hide.set(!this.hide());
        event.stopPropagation();
    }

    /**
     * Gets and checks the inputs in the login form.
     * @author Finn Tigchelaar
     */
    public async handleSubmitButton(): Promise<void> {
        const email: string = this.loginForm.value.email;
        const password: string = this.loginForm.value.password;

        if (this.checkInput(email) && this.checkInput(password)) {
            const response: ResponseLoginData = await this.submitLogin(email, password);
            this.handleResponse(response);
        }
    }

    /**
     * Checks whether the input isn't empty.
     * @param value The value to be checked on
     * @returns Whether the input was empty
     * @author Finn Tigchelaar
     */
    public checkInput(value: string): boolean {
        return value?.trim().length > 0;
    }

    /**
     * Formats the login data and submits a login request to the back-end.
     * @param email The email to be sent to the back-end.
     * @param password The password to be sent to the back-end
     * @returns The respnse of the back-end containing the role of the user
     * @author Finn Tigchelaar
     */
    private async submitLogin(email: string, password: string): Promise<ResponseLoginData> {
        const loginData: RequestLoginData = new RequestLoginData(email, password);
        return await this.loginService.loginRequest(loginData);
    }

    /**
     * Either opens a snackbar or sets the role of the user and redirects them to the home page depending on the response.
     * @param response The response to the login request as received from the back-end
     * @author Finn Tigchelaar
     */
    private handleResponse(response: ResponseLoginData): void {
        if (response.statusCode === 200) {
            sessionStorage.setItem("Role", response.body.role);
            this.router.navigate(["/"]);
        } else if (response.statusCode === 401) {
            this.matSnackBar.open("Foute login gegevens", "Sluiten", { duration: 3000, verticalPosition: "top" });
        } else if (response.statusCode === 500) {
            this.matSnackBar.open("Serverfout, kom later terug", "Sluiten", { duration: 3000, verticalPosition: "top" });
        } else {
            this.matSnackBar.open("Een onbekende error is ontstaan", "Sluiten", { duration: 3000, verticalPosition: "top" });
        }
    }
}
