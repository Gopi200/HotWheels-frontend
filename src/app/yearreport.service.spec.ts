import { TestBed } from "@angular/core/testing";

import { YearreportService } from "./yearreport.service";
import { provideHttpClientTesting } from "@angular/common/http/testing";
import { provideHttpClient } from "@angular/common/http";

describe("YearreportService", () => {
	let service: YearreportService;

	beforeEach(() => {
		// Configure the testing module with the UserService and HTTP testing utilities
		TestBed.configureTestingModule({
			providers: [provideHttpClient(), provideHttpClientTesting()]
		});
	});

	it("should be created", () => {
		expect(service).toBeTruthy();
	});
});
