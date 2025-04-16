import { ComponentFixture, TestBed } from "@angular/core/testing";
import { AccountListComponent } from "./accountlist.component";
import { provideHttpClientTesting } from "@angular/common/http/testing";
import { provideHttpClient } from "@angular/common/http";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Router, ActivatedRoute } from "@angular/router";
import { UserService } from "../user.service";
import { of } from "rxjs";

describe("AccountListComponent", () => {
	let component: AccountListComponent;
	let fixture: ComponentFixture<AccountListComponent>;
	let mockUserService: jasmine.SpyObj<UserService>;
	let mockRouter: jasmine.SpyObj<Router>;
	let mockMatSnackBar: jasmine.SpyObj<MatSnackBar>;
	let mockActivatedRoute: unknown;

	beforeEach(async () => {
		mockUserService = jasmine.createSpyObj("UserService", ["getAccountAmount", "logOut"]);
		mockRouter = jasmine.createSpyObj("Router", ["navigate"], { events: of() });
		mockMatSnackBar = jasmine.createSpyObj("MatSnackBar", ["open"]);
		// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
		mockActivatedRoute = { snapshot: { paramMap: { get: () => "1" } }, params: of({ id: "1" }) };

		TestBed.configureTestingModule({
			imports: [AccountListComponent],
			providers: [
				provideHttpClient(),
				provideHttpClientTesting(),
				{ provide: UserService, useValue: mockUserService },
				{ provide: Router, useValue: mockRouter },
				{ provide: MatSnackBar, useValue: mockMatSnackBar },
				{ provide: ActivatedRoute, useValue: mockActivatedRoute }
			]
		});

		fixture = TestBed.createComponent(AccountListComponent);
		component = fixture.componentInstance;
	});

	it("should create the component", () => {
		expect(component).toBeTruthy();
	});

	it("should handle errors correctly in handleError", () => {
		component.handleError(401);
		expect(mockUserService.logOut).toHaveBeenCalled();

		component.handleError(403);
		expect(mockRouter.navigate).toHaveBeenCalledWith(["/"]);

		component.handleError(204);
		expect(mockMatSnackBar.open).toHaveBeenCalledWith("Er kon geen data worden opgehaald", "Sluiten", { duration: 3000, verticalPosition: "top" });

		component.handleError(500);
		expect(mockMatSnackBar.open).toHaveBeenCalledWith("Serverfout, kom later terug", "Sluiten", { duration: 3000, verticalPosition: "top" });

		component.handleError(999);
		expect(mockMatSnackBar.open).toHaveBeenCalledWith("Een onbekende error is ontstaan", "Sluiten", { duration: 3000, verticalPosition: "top" });
	});
});
