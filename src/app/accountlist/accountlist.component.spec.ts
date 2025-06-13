import { ComponentFixture, TestBed } from "@angular/core/testing";
import { AccountListComponent } from "./accountlist.component";
import { provideHttpClientTesting } from "@angular/common/http/testing";
import { provideHttpClient } from "@angular/common/http";
import { MatSnackBar } from "@angular/material/snack-bar";
import { provideRouter } from "@angular/router";
import { UserService } from "../user.service";
import { routes } from "../app.routes";

describe("AccountListComponent", () => {
	let component: AccountListComponent;
	let fixture: ComponentFixture<AccountListComponent>;
	let mockUserService: jasmine.SpyObj<UserService>;
	let mockMatSnackBar: jasmine.SpyObj<MatSnackBar>;

	beforeEach(async () => {
		mockUserService = jasmine.createSpyObj("UserService", ["getAccountAmount", "logOut"]);
		mockMatSnackBar = jasmine.createSpyObj("MatSnackBar", ["open"]);

		TestBed.configureTestingModule({
			imports: [AccountListComponent],
			providers: [
				provideHttpClient(),
				provideHttpClientTesting(),
				provideRouter(routes),
				{ provide: UserService, useValue: mockUserService },
				{ provide: MatSnackBar, useValue: mockMatSnackBar }
			]
		});

		fixture = TestBed.createComponent(AccountListComponent);
		component = fixture.componentInstance;
	});

	it("should create the component", async () => {
		expect(component).toBeTruthy();
	});
});
