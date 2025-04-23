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

	beforeEach(() => {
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
        fixture.detectChanges();
	});

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
