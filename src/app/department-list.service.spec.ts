import { TestBed } from "@angular/core/testing";

import { DepartmentListService } from "./department-list.service";
import { provideHttpClientTesting } from "@angular/common/http/testing";
import { provideHttpClient } from "@angular/common/http";

describe("DepartmentListService", () => {
	let service: DepartmentListService;

	beforeEach(() => {
		// Configure the testing module with the UserService and HTTP testing utilities
		TestBed.configureTestingModule({
			providers: [provideHttpClient(), provideHttpClientTesting()]
		});
		// Inject the UserService and HttpTestingController for use in tests
		service = TestBed.inject(DepartmentListService);
	});

	it("should be created", () => {
		expect(service).toBeTruthy();
	});
});
