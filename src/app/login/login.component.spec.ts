import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginComponent } from './login.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { UserService } from '../user.service';
import { RequestLoginData, ResponseData } from '../userdata.model';
import { MatSnackBarModule } from '@angular/material/snack-bar';

describe('LoginComponent', () => {
    let component: LoginComponent;
    let fixture: ComponentFixture<LoginComponent>;
    let userServiceSpy: jasmine.SpyObj<UserService>;
    let routerSpy: jasmine.SpyObj<Router>;
    let snackBarSpy: jasmine.SpyObj<MatSnackBar>;

    beforeEach(async () => {
        // Create spies for the dependencies
        userServiceSpy = jasmine.createSpyObj('UserService', ['loginFetchRequest']);
        routerSpy = jasmine.createSpyObj('Router', ['navigate']);
        snackBarSpy = jasmine.createSpyObj('MatSnackBar', ['open']);

        // Configure the testing module
        await TestBed.configureTestingModule({
            imports: [
                ReactiveFormsModule, // Import ReactiveFormsModule for form handling
                MatSnackBarModule,  // Import MatSnackBarModule for snackbar functionality
                LoginComponent,     // Import the standalone LoginComponent
            ],
            providers: [
                { provide: UserService, useValue: userServiceSpy }, // Provide the mocked UserService
                { provide: Router, useValue: routerSpy },           // Provide the mocked Router
                { provide: MatSnackBar, useValue: snackBarSpy },    // Provide the mocked MatSnackBar
            ],
        }).compileComponents();

        // Create the component and trigger change detection
        fixture = TestBed.createComponent(LoginComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create the component', () => {
        // Test to ensure the LoginComponent is successfully created
        expect(component).toBeTruthy();
    });

    it('should initialize the login form with empty values', () => {
        // Test to ensure the login form is initialized with empty values
        const emailControl = component['loginForm'].get('email');
        const passwordControl = component['loginForm'].get('password');

        expect(emailControl?.value).toBeNull();
        expect(passwordControl?.value).toBeNull();
    });

    it('should return true for valid input', () => {
        // Test the checkInput method for valid input
        expect(component.checkInput('valid input')).toBeTrue();
    });

    it('should return false for invalid input', () => {
        // Test the checkInput method for invalid input
        expect(component.checkInput('')).toBeFalse();
        expect(component.checkInput('   ')).toBeFalse();
    });

    it('should toggle the hide signal when clickEvent is called', () => {
        // Test the clickEvent method to ensure it toggles the hide signal
        const initialHideValue = component.hide();
        component.clickEvent(new MouseEvent('click'));
        expect(component.hide()).toBe(!initialHideValue);
    });

    it('should call submitLogin and handleResponse on valid input', async () => {
        // Test handleSubmitButton with valid input
        const mockResponse = new ResponseData(200, {role: 'ADMIN'});
        userServiceSpy.loginFetchRequest.and.returnValue(Promise.resolve(mockResponse));

        // Set form values indirectly
        component['loginForm'].setValue({ email: 'test@example.com', password: 'Password123' });

        await component.handleSubmitButton();

        // Verify that loginFetchRequest and navigation were called
        expect(userServiceSpy.loginFetchRequest).toHaveBeenCalledWith(jasmine.any(RequestLoginData));
        expect(routerSpy.navigate).toHaveBeenCalledWith(['/']);
    });

    it('should not call submitLogin or handleResponse on invalid input', async () => {
        // Test handleSubmitButton with invalid input
        component['loginForm'].setValue({ email: '', password: '' });

        await component.handleSubmitButton();

        // Verify that loginFetchRequest, navigation, and snackbar were not called
        expect(userServiceSpy.loginFetchRequest).not.toHaveBeenCalled();
        expect(routerSpy.navigate).not.toHaveBeenCalled();
        expect(snackBarSpy.open).not.toHaveBeenCalled();
    });

    it('should navigate to "/" on status 200', () => {
        // Test handleResponse for status 200
        const response = new ResponseData(200, {role: 'ADMIN'});
        component['handleResponse'](response);

        // Verify that navigation was called
        expect(routerSpy.navigate).toHaveBeenCalledWith(['/']);
    });

    it('should show "Foute login gegevens" snackbar on status 401', () => {
        // Test handleResponse for status 400
        const response = new ResponseData(401, {role: 'Invalid email/password'});
        component['handleResponse'](response);

        // Verify that the snackbar was called with the correct message
        expect(snackBarSpy.open).toHaveBeenCalledWith('Foute login gegevens', 'Sluiten', {
            duration: 3000,
            verticalPosition: 'top',
        });
    });

    it('should show "Serverfout, kom later terug" snackbar on status 500', () => {
        // Test handleResponse for status 500
        const response = new ResponseData(500, {role: 'Internal Server Error'});
        component['handleResponse'](response);

        // Verify that the snackbar was called with the correct message
        expect(snackBarSpy.open).toHaveBeenCalledWith('Serverfout, kom later terug', 'Sluiten', {
            duration: 3000,
            verticalPosition: 'top',
        });
    });

    it('should show "Een onbekende error is ontstaan" snackbar for unknown status', () => {
        // Test handleResponse for an unknown status
        const response = new ResponseData(999, {role: 'Unknown Error'});
        component['handleResponse'](response);

        // Verify that the snackbar was called with the correct message
        expect(snackBarSpy.open).toHaveBeenCalledWith('Een onbekende error is ontstaan', 'Sluiten', {
            duration: 3000,
            verticalPosition: 'top',
        });
    });
});
