import { ComponentFixture, TestBed } from "@angular/core/testing";
import { ChangingPasswordComponent } from "./changing-password.component";
import { UserService } from "../user.service";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Router } from "@angular/router";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatButtonModule } from "@angular/material/button";
import { ReactiveFormsModule } from "@angular/forms";
import { MatSelectModule } from "@angular/material/select";
import { CommonModule } from "@angular/common";

describe("ChangingPasswordComponent", () => {
	let component: ChangingPasswordComponent;
	let fixture: ComponentFixture<ChangingPasswordComponent>;
	let userServiceMock: jasmine.SpyObj<UserService>;
	let matSnackBarMock: jasmine.SpyObj<MatSnackBar>;
	let routerMock: jasmine.SpyObj<Router>;

	beforeEach(async () => {
		userServiceMock = jasmine.createSpyObj("UserService", ["createAccountRequest"]);
		matSnackBarMock = jasmine.createSpyObj("MatSnackBar", ["open"]);
		routerMock = jasmine.createSpyObj("Router", ["navigate"]);

		await TestBed.configureTestingModule({
			imports: [MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule, MatSelectModule, CommonModule],
			providers: [
				{ provide: UserService, useValue: userServiceMock },
				{ provide: MatSnackBar, useValue: matSnackBarMock },
				{ provide: Router, useValue: routerMock }
			]
		}).compileComponents();

		fixture = TestBed.createComponent(ChangingPasswordComponent);
		component = fixture.componentInstance;
	});

	it("should create the component", () => {
		expect(component).toBeTruthy();
	});
});
