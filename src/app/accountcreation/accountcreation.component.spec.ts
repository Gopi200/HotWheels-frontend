import { ComponentFixture, TestBed } from "@angular/core/testing";
import { AccountcreationComponent } from "./accountcreation.component";
import { UserService } from "../user.service";
import { DepartmentListService } from "../department-list.service";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Router } from "@angular/router";
import { ReactiveFormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatButtonModule } from "@angular/material/button";
import { MatSelectModule } from "@angular/material/select";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { ResponseDepartmentData } from "../department-list";

describe("AccountcreationComponent", () => {
	let component: AccountcreationComponent;
	let fixture: ComponentFixture<AccountcreationComponent>;
	let userServiceMock: jasmine.SpyObj<UserService>;
	let departmentListServiceMock: jasmine.SpyObj<DepartmentListService>;
	let matSnackBarMock: jasmine.SpyObj<MatSnackBar>;
	let routerMock: jasmine.SpyObj<Router>;

	beforeEach(async () => {
		userServiceMock = jasmine.createSpyObj("UserService", ["createAccountRequest"]);
		departmentListServiceMock = jasmine.createSpyObj("DepartmentListService", ["departmentListFetchrequest"]);
		matSnackBarMock = jasmine.createSpyObj("MatSnackBar", ["open"]);
		routerMock = jasmine.createSpyObj("Router", ["navigate"]);

		await TestBed.configureTestingModule({
			imports: [AccountcreationComponent, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule, BrowserAnimationsModule],
			providers: [
				{ provide: UserService, useValue: userServiceMock },
				{ provide: DepartmentListService, useValue: departmentListServiceMock },
				{ provide: MatSnackBar, useValue: matSnackBarMock },
				{ provide: Router, useValue: routerMock }
			]
		}).compileComponents();

		fixture = TestBed.createComponent(AccountcreationComponent);
		component = fixture.componentInstance;
	});

	it("should create the component", () => {
		expect(component).toBeTruthy();
	});

	it("should fetch and set departments on initialization", async () => {
		const mockDepartments: ResponseDepartmentData[] = [new ResponseDepartmentData("IT"), new ResponseDepartmentData("HR")];
		departmentListServiceMock.departmentListFetchrequest.and.returnValue(Promise.resolve(mockDepartments));

		await component.ngOnInit();

		expect(departmentListServiceMock.departmentListFetchrequest).toHaveBeenCalled();
		expect(component["departments"]).toEqual(["IT", "HR"]);
	});

	it("should validate input correctly", () => {
		expect(component.checkInput("valid input")).toBeTrue();
		expect(component.checkInput("")).toBeFalse();
		expect(component.checkInput("   ")).toBeFalse();
	});

	it("should handle form submission and call createAccountRequest", async () => {
		component.accountCreationForm.setValue({
			email: "test@example.com",
			firstname: "John",
			lastname: "Doe",
			department: "IT"
		});

		const mockResponse: {
			statusCode: number;
			body: { password: string };
		} = { statusCode: 200, body: { password: "password123" } };
		userServiceMock.createAccountRequest.and.returnValue(Promise.resolve(mockResponse));

		await component.handleSubmitButton();

		expect(userServiceMock.createAccountRequest).toHaveBeenCalledWith(
			jasmine.objectContaining({
				email: "test@example.com",
				firstname: "John",
				lastname: "Doe",
				department: "IT"
			})
		);
		expect(matSnackBarMock.open).toHaveBeenCalledWith("Password: password123", "Sluiten", jasmine.any(Object));
	});

	it("should handle response and show appropriate snackbar messages", () => {
		const responseCases: {
			statusCode: number;
			body: {
				password: string;
			};
		}[] = [
			{ statusCode: 200, body: { password: "password123" } },
			{ statusCode: 400, body: { password: "Ongeldige account gegevens" } },
			{ statusCode: 409, body: { password: "Account bestaat al" } },
			{ statusCode: 500, body: { password: "Serverfout, kom later terug" } },
			{ statusCode: 999, body: { password: "Een onbekende error is ontstaan" } }
		];

		responseCases.forEach((response) => {
			component["handleResponse"](response);
			const expectedMessage: string = response.statusCode === 200 ? `Password: ${response.body.password}` : response.body.password;
			expect(matSnackBarMock.open).toHaveBeenCalledWith(expectedMessage, "Sluiten", jasmine.any(Object));
		});
	});
});
