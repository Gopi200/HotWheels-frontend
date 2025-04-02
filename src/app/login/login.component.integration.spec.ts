import { ComponentFixture, fakeAsync, TestBed, tick } from "@angular/core/testing";
import { LoginComponent } from "./login.component";
import { HttpTestingController, provideHttpClientTesting, TestRequest } from "@angular/common/http/testing";
import { Router } from "@angular/router";
import { MatSnackBar } from "@angular/material/snack-bar";
import { ReactiveFormsModule } from "@angular/forms";
import { provideHttpClient } from "@angular/common/http";
import { provideAnimations } from "@angular/platform-browser/animations";
import { RequestLoginData } from "../userdata.model";

describe("LoginComponent Integration", () => {
    let component: LoginComponent;
    let fixture: ComponentFixture<LoginComponent>;
    let httpMock: HttpTestingController;
    let router: Router;
    let snackBar: MatSnackBar;


    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [
                LoginComponent,
                ReactiveFormsModule,
            ],
            providers: [
                provideHttpClient(),
                provideHttpClientTesting(),
                provideAnimations(),
                {
                    provide: Router,
                    useValue: jasmine.createSpyObj("Router", ["navigate"])
                },
                {
                    provide: MatSnackBar,
                    useValue: jasmine.createSpyObj("MatSnackBar", ["open"])
                }
            ]
        });

        fixture = TestBed.createComponent(LoginComponent);
        component = fixture.componentInstance;
        httpMock = TestBed.inject(HttpTestingController);
        router = TestBed.inject(Router);
        snackBar = TestBed.inject(MatSnackBar);
        fixture.detectChanges();
    });

    afterEach(() => {
        httpMock.verify();
    });

    it("should log in successfully with valid credentials", fakeAsync(() => {
        // Set valid form values
        component.loginForm.setValue({ email: "test@example.com", password: "Password123" });

        // Call the handleSubmitButton method
        component.handleSubmitButton();

        // Verify HTTP request was made
        const req: TestRequest = httpMock.expectOne("http://localhost:3002/login");
        expect(req.request.method).toBe("POST");
        expect(req.request.body).toEqual(jasmine.any(RequestLoginData));

        // Simulate successful backend response
        req.flush("ADMIN");

        tick();

        // Trigger change detection to update the view
        fixture.detectChanges();

        // Verify that the router navigates correctly
        expect(router.navigate).toHaveBeenCalledWith(["/"]);


    }));

    it("should show error message if login fails (401)", fakeAsync(() => {
        // Set valid form values
        component.loginForm.setValue({ email: "test@example.com", password: "wrongpassword" });

        // Call the handleSubmitButton method
        component.handleSubmitButton();

        // Verify HTTP request was made
        const req: TestRequest = httpMock.expectOne("http://localhost:3002/login");
        expect(req.request.method).toBe("POST");
        expect(req.request.body).toEqual(jasmine.any(RequestLoginData));

        // Simulate failed backend response
        req.flush("Invalid email/password", { status: 401, statusText: "" });

        tick();

        // Trigger change detection to update the view
        fixture.detectChanges();

        // Verify that the snack bar opens with the correct message
        expect(snackBar.open).toHaveBeenCalledWith("Foute login gegevens", "Sluiten", { duration: 3000, verticalPosition: "top" });
    }));

    it("should show error message if server error occurs (500)", fakeAsync(() => {
        // Set valid form values
        component.loginForm.setValue({ email: "test@example.com", password: "Password123" });

        // Call the handleSubmitButton method
        component.handleSubmitButton();

        // Verify HTTP request was made
        const req: TestRequest = httpMock.expectOne("http://localhost:3002/login");
        expect(req.request.method).toBe("POST");
        expect(req.request.body).toEqual(jasmine.any(RequestLoginData));

        // Simulate backend server error response
        req.flush("Internal Server Error", { status: 500, statusText: "" });

        tick();

        // Trigger change detection to update the view
        fixture.detectChanges();

        // Verify that the snack bar opens with the correct message
        expect(snackBar.open).toHaveBeenCalledWith("Serverfout, kom later terug", "Sluiten", { duration: 3000, verticalPosition: "top" });
    }));
});