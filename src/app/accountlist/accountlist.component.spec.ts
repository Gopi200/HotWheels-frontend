import { ComponentFixture, TestBed } from "@angular/core/testing";
import { AccountListComponent } from "./accountlist.component";
import { provideHttpClientTesting } from "@angular/common/http/testing";
import { provideHttpClient } from "@angular/common/http";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Router } from "@angular/router";
import { UserService } from "../user.service";

describe("AccountListComponent", () => {
	let component: AccountListComponent;
	let fixture: ComponentFixture<AccountListComponent>;
	let mockUserService: jasmine.SpyObj<UserService>;
	let mockRouter: jasmine.SpyObj<Router>;
	let mockMatSnackBar: jasmine.SpyObj<MatSnackBar>;

	beforeEach(() => {
		mockUserService = jasmine.createSpyObj("UserService", ["getAccountAmount", "logOut"]);
		mockRouter = jasmine.createSpyObj("Router", ["navigate"]);
		mockMatSnackBar = jasmine.createSpyObj("MatSnackBar", ["open"]);

		TestBed.configureTestingModule({
			imports: [AccountListComponent],
			providers: [
				provideHttpClient(),
				provideHttpClientTesting(),
				{ provide: UserService, useValue: mockUserService },
				{ provide: Router, useValue: mockRouter },
				{ provide: MatSnackBar, useValue: mockMatSnackBar }
			]
		});

		fixture = TestBed.createComponent(AccountListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
	});

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
