import { ComponentFixture, TestBed } from "@angular/core/testing";
import { LoginComponent } from "./login.component";
import { ReactiveFormsModule } from "@angular/forms";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Router } from "@angular/router";
import { UserService } from "../user.service";
import { RequestLoginData, ResponseLoginData } from "../logindata.model";
import { MatSnackBarModule } from "@angular/material/snack-bar";
import { HarnessLoader } from "@angular/cdk/testing";
import { TestbedHarnessEnvironment } from "@angular/cdk/testing/testbed";
import { MatFormFieldHarness } from "@angular/material/form-field/testing";
import { MatInputHarness } from "@angular/material/input/testing";

describe("LoginComponent", () => {
    let component: LoginComponent;
    let fixture: ComponentFixture<LoginComponent>;
    let loader: HarnessLoader;
    let userServiceSpy: jasmine.SpyObj<UserService>;
    let routerSpy: jasmine.SpyObj<Router>;
    let snackBarSpy: jasmine.SpyObj<MatSnackBar>;

    beforeEach(async () => {
        // Create spies for the dependencies
        userServiceSpy = jasmine.createSpyObj("UserService", ["loginRequest"]);
        routerSpy = jasmine.createSpyObj("Router", ["navigate"]);
        snackBarSpy = jasmine.createSpyObj("MatSnackBar", ["open"]);

        // Configure the testing module
        await TestBed.configureTestingModule({
            imports: [
                ReactiveFormsModule, // Import ReactiveFormsModule for form handling
                MatSnackBarModule, // Import MatSnackBarModule for snackbar functionality
                LoginComponent // Import the standalone LoginComponent
            ],
            providers: [
                { provide: UserService, useValue: userServiceSpy }, // Provide the mocked UserService
                { provide: Router, useValue: routerSpy }, // Provide the mocked Router
                { provide: MatSnackBar, useValue: snackBarSpy } // Provide the mocked MatSnackBar
            ]
        }).compileComponents();

        // Create the component and trigger change detection
        fixture = TestBed.createComponent(LoginComponent);
        loader = TestbedHarnessEnvironment.loader(fixture);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create the component", () => {
        // Test to ensure the LoginComponent is successfully created
        expect(component).toBeTruthy();
    });

    it("should initialize the login form with empty values", async () => {
        // Test to ensure the login form is initialized with empty values
        const formFieldHarnesses: MatFormFieldHarness[] = await loader.getAllHarnesses(MatFormFieldHarness);

        for (let i: number = 0; i < formFieldHarnesses.length; i++) {
            const inputHarness: MatInputHarness = (await formFieldHarnesses[i].getControl()) as MatInputHarness;
            expect(await inputHarness.getValue()).toBe("");
        }
    });

    it("should return true for valid input", () => {
        // Test the checkInput method for valid input
        expect(component.checkInput("valid input")).toBeTrue();
    });

    it("should return false for invalid input", () => {
        // Test the checkInput method for invalid input
        expect(component.checkInput("")).toBeFalse();
        expect(component.checkInput("   ")).toBeFalse();
    });

    it("should toggle the hide signal when clickEvent is called", () => {
        // Test the clickEvent method to ensure it toggles the hide signal
        const initialHideValue: boolean = component.hide();
        component.clickEvent(new MouseEvent("click"));
        expect(component.hide()).toBe(!initialHideValue);
    });

    it("should call submitLogin and handleResponse on valid input", async () => {
        // Test handleSubmitButton with valid input
        const mockResponse: ResponseLoginData = new ResponseLoginData(200, { role: "ADMIN" });
        userServiceSpy.loginRequest.and.returnValue(Promise.resolve(mockResponse));

        // Set form values indirectly
        component.loginForm.setValue({ email: "test@example.com", password: "Password123" });

        await component.handleSubmitButton();

        // Verify that loginFetchRequest and navigation were called
        expect(userServiceSpy.loginRequest).toHaveBeenCalledWith(jasmine.any(RequestLoginData));
        expect(routerSpy.navigate).toHaveBeenCalledWith(["/"]);
    });

    it("should not call submitLogin or handleResponse on invalid input", async () => {
        // Test handleSubmitButton with invalid input
        component.loginForm.setValue({ email: "", password: "" });

        await component.handleSubmitButton();

        // Verify that loginFetchRequest, navigation, and snackbar were not called
        expect(userServiceSpy.loginRequest).not.toHaveBeenCalled();
        expect(routerSpy.navigate).not.toHaveBeenCalled();
        expect(snackBarSpy.open).not.toHaveBeenCalled();
    });

    it('should navigate to "/" on status 200', () => {
        // Test handleResponse for status 200
        const response: ResponseLoginData = new ResponseLoginData(200, { role: "ADMIN" });
        component["handleResponse"](response);

        // Verify that navigation was called
        expect(routerSpy.navigate).toHaveBeenCalledWith(["/"]);
    });

    it('should show "Foute login gegevens" snackbar on status 401', () => {
        // Test handleResponse for status 400
        const response: ResponseLoginData = new ResponseLoginData(401, { role: "Invalid email/password" });
        component["handleResponse"](response);

        // Verify that the snackbar was called with the correct message
        expect(snackBarSpy.open).toHaveBeenCalledWith("Foute login gegevens", "Sluiten", {
            duration: 3000,
            verticalPosition: "top"
        });
    });

    it('should show "Serverfout, kom later terug" snackbar on status 500', () => {
        // Test handleResponse for status 500
        const response: ResponseLoginData = new ResponseLoginData(500, { role: "Internal Server Error" });
        component["handleResponse"](response);

        // Verify that the snackbar was called with the correct message
        expect(snackBarSpy.open).toHaveBeenCalledWith("Serverfout, kom later terug", "Sluiten", {
            duration: 3000,
            verticalPosition: "top"
        });
    });

    it('should show "Een onbekende error is ontstaan" snackbar for unknown status', () => {
        // Test handleResponse for an unknown status
        const response: ResponseLoginData = new ResponseLoginData(999, { role: "Unknown Error" });
        component["handleResponse"](response);

        // Verify that the snackbar was called with the correct message
        expect(snackBarSpy.open).toHaveBeenCalledWith("Een onbekende error is ontstaan", "Sluiten", {
            duration: 3000,
            verticalPosition: "top"
        });
    });
});
