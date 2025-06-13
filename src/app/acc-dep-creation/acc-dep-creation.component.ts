import { Component, inject, OnInit } from "@angular/core";
import { FormControl, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { UserService } from "../user.service";
import { Router } from "@angular/router";
import { MatSnackBar } from "@angular/material/snack-bar";
import { MatSelectModule } from "@angular/material/select";
import { DepartmentDataResponse, ResponseDepartmentData } from "../department-list";
import { DepartmentListService } from "../department-list.service";
import { CommonModule } from "@angular/common";
import { RequestAccountCreation, ResponseAccountData } from "../accountcreation.model";

@Component({
	selector: "app-accountcreation",
	imports: [MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule, MatSelectModule, CommonModule],
	templateUrl: "./acc-dep-creation.component.html",
	styleUrl: "./acc-dep-creation.component.scss"
})
export class AccDepCreationComponent implements OnInit {
	private accountCreationService: UserService = inject(UserService);
	private departmentListService: DepartmentListService = inject(DepartmentListService);
	protected departments: string[] = [];

	public constructor(
		private router: Router,
		private matSnackBar: MatSnackBar
	) {}

	/**
	 * It is invoked only once when its instantiated.
	 * @author Finn Tigchelaar
	 */
	public async ngOnInit(): Promise<void> {
		const departments: ResponseDepartmentData[] = await this.departmentListService.departmentListFetchrequest();
		this.setDepartmentsForInput(departments);
	}

	private _accountCreationForm: FormGroup<{ email: FormControl; firstname: FormControl; lastname: FormControl; department: FormControl }> = new FormGroup<{
		email: FormControl;
		firstname: FormControl;
		lastname: FormControl;
		department: FormControl;
	}>({
		email: new FormControl(),
		firstname: new FormControl(),
		lastname: new FormControl(),
		department: new FormControl()
	});

	private _departmentCreationForm: FormGroup<{ name: FormControl }> = new FormGroup<{
		name: FormControl;
	}>({
		name: new FormControl()
	});
	public get departmentCreationForm(): FormGroup<{ name: FormControl }> {
		return this._departmentCreationForm;
	}
	private set departmentCreationForm(value: FormGroup<{ name: FormControl }>) {
		this._departmentCreationForm = value;
	}

	/**
	 * Gets the account creation form.
	 * @returns The form group used for making a new account.
	 * @author Finn Tigchelaar
	 */
	public get accountCreationForm(): FormGroup<{ email: FormControl; firstname: FormControl; lastname: FormControl; department: FormControl }> {
		return this._accountCreationForm;
	}

	/**
	 * Sets the account creation form.
	 * @author Finn Tigchelaar
	 */
	private set accountCreationForm(value) {
		this._accountCreationForm = value;
	}

	/**
	 * Gets and checks the inputs in the account creation form.
	 * @author Finn Tigchelaar
	 */
	public async handleSubmitButton(): Promise<void> {
		const email: string = this.accountCreationForm.value.email;
		const firstname: string = this.accountCreationForm.value.firstname;
		const lastname: string = this.accountCreationForm.value.lastname;
		const department: string = this.accountCreationForm.value.department;

		if (this.checkInput(email) && this.checkInput(firstname) && this.checkInput(lastname) && this.checkInput(department)) {
			const response: ResponseAccountData = await this.submitAccountCreation(email, firstname, lastname, department);

			if (response.statusCode === 200) {
				this.displayPassword(response.body.password);
			}
		}
	}

	public async createDepSubmitButton(): Promise<void> {
		const name: string = this.departmentCreationForm.value.name;

		if (this.checkInput(name)) {
			const response: DepartmentDataResponse = await this.submitDepartmentCreation(name);

			if (response.statusCode === 200) {
				this.departmentCreatedPopup();
				this.router.navigate(["/admin/afdelingen"]);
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
	 * Formats the account creation data and submits a create account request to the back-end.
	 * @param email The email to be sent to the back-end.
	 * @param firstname The firstname to be sent to the back-end.
	 * @param lastname The lastname to be sent to the back-end.
	 * @param department The department to be sent to the back-end.
	 * @returns The response of the back-end containing the password of the new account.
	 * @author Finn Tigchelaar
	 */
	private async submitAccountCreation(email: string, firstname: string, lastname: string, department: string): Promise<ResponseAccountData> {
		const newAccount: RequestAccountCreation = new RequestAccountCreation(email, firstname, lastname, department);
		return await this.accountCreationService.createAccountRequest(newAccount);
	}

	/**
	 * @param name is a string
	 * @returns returns the service
	 * @author Noah Benabdallah
	 */
	private async submitDepartmentCreation(name: string): Promise<DepartmentDataResponse> {
		const newDepartment: ResponseDepartmentData = new ResponseDepartmentData(name);
		return await this.departmentListService.createDepartmentRequest(newDepartment);
	}

	/**
	 * Makes an array of departments from the array of objects.
	 * @param departments is the array of objects.
	 * @author Finn Tigchelaar
	 */
	private setDepartmentsForInput(departments: ResponseDepartmentData[]): void {
		this.departments = departments.map((dept) => dept.name);
	}

	/**
	 * Shows the password of the newly created account depending on the response.
	 * @param password the password of the newly created account
	 * @author Finn Tigchelaar
	 */
	private displayPassword(password: string): void {
		this.matSnackBar.open(`Password: ${password}`, "Sluiten", {
			duration: Infinity,
			horizontalPosition: "center",
			verticalPosition: "top",
			panelClass: ["custom-snackbar"]
		});
	}

	private departmentCreatedPopup(): void {
		this.matSnackBar.open(`Afdeling is aangemaakt`, "Sluiten", {
			duration: Infinity,
			horizontalPosition: "center",
			verticalPosition: "top",
			panelClass: ["custom-snackbar"]
		});
	}
}
