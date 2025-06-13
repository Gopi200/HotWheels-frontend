import { TestBed } from "@angular/core/testing";
import { CustomDateAdapter } from "./custom-date-adapter";
import { DateAdapter } from "@angular/material/core";

describe("CustomDateAdapter", () => {
	let adapter: CustomDateAdapter;

	beforeEach(() => {
		// Configure the testing module with the UserService and HTTP testing utilities
		TestBed.configureTestingModule({
			providers: [{ provide: DateAdapter, useClass: CustomDateAdapter }]
		});
		// Inject the UserService and HttpTestingController for use in tests
		adapter = TestBed.inject(DateAdapter) as CustomDateAdapter;
	});

	it("should create an instance", () => {
		expect(adapter).toBeTruthy();
	});

	it("should start weeks on day 1", () => {
		expect(adapter.getFirstDayOfWeek()).toBe(1);
	});
});
