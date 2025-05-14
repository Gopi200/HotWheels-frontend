import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import { FormControl, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Router } from "@angular/router";
import { UserService } from "../user.service";
import { ChangePassword } from "../changepassword.model";

@Component({
	selector: "app-changing-password",
	imports: [MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule, MatSelectModule, CommonModule],
	templateUrl: "./changing-password.component.html",
	styleUrl: "./changing-password.component.scss"
})
export class ChangingPasswordComponent {
	private userService: UserService = inject(UserService);
	protected departments: string[] = [];

	public constructor(
		private router: Router,
		private matSnackBar: MatSnackBar
	) {}

	private _changePasswordForm: FormGroup<{ oldPassword: FormControl; newPassword: FormControl; newPasswordAgain: FormControl }> = new FormGroup<{
		oldPassword: FormControl;
		newPassword: FormControl;
		newPasswordAgain: FormControl;
	}>({
		oldPassword: new FormControl(),
		newPassword: new FormControl(),
		newPasswordAgain: new FormControl()
	});

	public get changePasswordForm(): FormGroup<{ oldPassword: FormControl; newPassword: FormControl; newPasswordAgain: FormControl }> {
		return this._changePasswordForm;
	}
	private set changePasswordForm(value) {
		this._changePasswordForm = value;
	}

	/**
	 * Gets and checks the inputs in the password change form.
	 * @author Finn Tigchelaar
	 */
	public async handleSubmitButton(): Promise<void> {
		const oldPassword: string = this.changePasswordForm.value.oldPassword;
		const newPassword: string = this.changePasswordForm.value.newPassword;
		const newPasswordAgain: string = this.changePasswordForm.value.newPasswordAgain;

		if (this.checkInput(oldPassword) && this.checkInput(newPassword) && this.checkInput(newPasswordAgain)) {
			if (newPassword === newPasswordAgain) {
				const response: number = await this.submitPasswordChange(oldPassword, newPassword);
				this.handleResponse(response);
			}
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
	 * Sets the oldpassword and newpassword in an object and sends it to the service file.
	 * @param oldPassword is the current password of the user.
	 * @param newPassword is the new password of the user.
	 * @returns the statuscode of the backend.
	 * @author Finn Tigchelaar
	 */
	private async submitPasswordChange(oldPassword: string, newPassword: string): Promise<number> {
		const passwords: ChangePassword = new ChangePassword(oldPassword, newPassword);
		return await this.userService.updatePassword(passwords);
	}

	/**
	 * Shows a snackbar with the given message.
	 * @param response is the statuscode that came from the backend.
	 * @author Finn Tigchelaar
	 */
	private handleResponse(response: number): void {
		if (response === 200) {
			this.matSnackBar.open("Wachtwoord succesvol veranderd", "Sluiten", { duration: 3000, verticalPosition: "top" });
		} else if (response === 400) {
			this.matSnackBar.open("Ongeldige wachtwoord gegevens", "Sluiten", { duration: 3000, verticalPosition: "top" });
		} else if (response === 500) {
			this.matSnackBar.open("Serverfout, kom later terug", "Sluiten", { duration: 3000, verticalPosition: "top" });
		} else {
			this.matSnackBar.open("Een onbekende error is ontstaan", "Sluiten", { duration: 3000, verticalPosition: "top" });
		}
	}
}
