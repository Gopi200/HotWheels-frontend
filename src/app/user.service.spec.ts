import { TestBed } from "@angular/core/testing";
import { provideHttpClientTesting, HttpTestingController, TestRequest } from "@angular/common/http/testing";
import { UserService } from "./user.service";
import { provideHttpClient } from "@angular/common/http";
import { AccountListInterface } from "./accountlist";
import { BehaviorSubject } from "rxjs";

describe("UserService", () => {
	let service: UserService;
	let httpMock: HttpTestingController;

	beforeEach(() => {
		// Configure the testing module with the UserService and HTTP testing utilities
		TestBed.configureTestingModule({
			providers: [provideHttpClient(), provideHttpClientTesting()]
		});
		// Inject the UserService and HttpTestingController for use in tests
		service = TestBed.inject(UserService);
		httpMock = TestBed.inject(HttpTestingController);
	});

	afterEach(() => {
		// Verify that no HTTP requests are left outstanding after each test
		httpMock.verify();
	});

	it("Should be created", () => {
		// Test to ensure the UserService is successfully created
		expect(service).toBeTruthy();
	});

	it("should fetch account amount and cache it", async () => {
		const promise: Promise<number> = service.getAccountAmount();

		const req: TestRequest = httpMock.expectOne("http://localhost:3002/admin/accountlist/amount");
		expect(req.request.method).toBe("GET");
		req.flush({ count: 42 });

		const amount: number = await promise;
		expect(amount).toBe(42);

		// Second call should not trigger a request
		const cachedAmount: number = await service.getAccountAmount();
		expect(cachedAmount).toBe(42);
	});

	it("should fetch and update accountSubject with paged accounts", async () => {
		// Force set accountAmount by mocking the response
		const amountPromise: Promise<number> = service.getAccountAmount();

		const amountReq: TestRequest = httpMock.expectOne("http://localhost:3002/admin/accountlist/amount");
		expect(amountReq.request.method).toBe("GET");
		amountReq.flush({ count: 2 });

		await amountPromise;

		// Prepare mock accounts for the data fetch
		const mockAccounts: AccountListInterface[] = [
			{ firstname: "A", lastname: "B", email: "a@b.com", department: "IT", role: "Admin", emission: "1" },
			{ firstname: "C", lastname: "D", email: "c@d.com", department: "HR", role: "User", emission: "2" }
		];

		const updatePromise: Promise<void> = service.updateAccounts(0, 2);

		const accountsReq: TestRequest = httpMock.expectOne("http://localhost:3002/admin/accountlist/0");
		expect(accountsReq.request.method).toBe("GET");
		accountsReq.flush(mockAccounts);

		await updatePromise;

		const result: AccountListInterface[] = service.getAccountSubject().getValue();
		expect(result.length).toBe(2);
		expect(result[0].email).toBe("a@b.com");
	});

	it("should return the account subject as BehaviorSubject", () => {
		const subject: BehaviorSubject<AccountListInterface[]> = service.getAccountSubject();
		expect(subject).toBeTruthy();
		expect(subject.getValue()).toEqual([]);
	});
});
