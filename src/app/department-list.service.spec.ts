import { TestBed } from "@angular/core/testing";

import { DepartmentListService } from "./department-list.service";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { provideHttpClient } from "@angular/common/http";

describe("DepartmentListService", () => {
	let service: DepartmentListService;
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	let httpMock: HttpTestingController;

	beforeEach(() => {
		// Configure the testing module with the UserService and HTTP testing utilities
		TestBed.configureTestingModule({
			providers: [provideHttpClient(), provideHttpClientTesting()]
		});
		// Inject the UserService and HttpTestingController for use in tests
		service = TestBed.inject(DepartmentListService);
		httpMock = TestBed.inject(HttpTestingController);
	});

	it("should be created", () => {
		expect(service).toBeTruthy();
	});
});
