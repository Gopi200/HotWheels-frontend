import { TestBed } from "@angular/core/testing";

import { YearreportService } from "./yearreport.service";
import { provideHttpClientTesting } from "@angular/common/http/testing";
import { provideHttpClient } from "@angular/common/http";

describe("YearreportService", () => {
	let service: YearreportService;
<<<<<<< HEAD
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	let httpMock: HttpTestingController;
=======
>>>>>>> 3fffe00fbe76c232d809d91a873dbf1fbb01d096

	beforeEach(() => {
		// Configure the testing module with the UserService and HTTP testing utilities
		TestBed.configureTestingModule({
			providers: [provideHttpClient(), provideHttpClientTesting()]
		});
<<<<<<< HEAD
		// Inject the UserService and HttpTestingController for use in tests
		service = TestBed.inject(YearreportService);
		httpMock = TestBed.inject(HttpTestingController);
=======
>>>>>>> 3fffe00fbe76c232d809d91a873dbf1fbb01d096
	});

	it("should be created", () => {
		expect(service).toBeTruthy();
	});
});
