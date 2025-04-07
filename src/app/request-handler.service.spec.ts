import { TestBed } from "@angular/core/testing";

import { RequestHandlerService } from "./request-handler.service";
import { provideHttpClient } from "@angular/common/http";

describe("RequestHandlerService", () => {
	let service: RequestHandlerService;

	beforeEach(() => {
		TestBed.configureTestingModule({
			providers: [provideHttpClient()]
		});
		service = TestBed.inject(RequestHandlerService);
	});

	it("should be created", () => {
		expect(service).toBeTruthy();
	});
});
