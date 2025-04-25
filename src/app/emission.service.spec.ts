import { TestBed } from "@angular/core/testing";

import { EmissionService } from "./emission.service";
import { provideHttpClient } from "@angular/common/http";

describe("EmissionService", () => {
	let service: EmissionService;

	beforeEach(() => {
		TestBed.configureTestingModule({
			providers: [provideHttpClient()]
		});
		service = TestBed.inject(EmissionService);
	});

	it("should be created", () => {
		expect(service).toBeTruthy();
	});
});
