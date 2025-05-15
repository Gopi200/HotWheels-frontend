import { TestBed } from "@angular/core/testing";

import { StatusHandlerService } from "./status-handler.service";
import { RouterModule } from "@angular/router";
import { routes } from "./app.routes";
import { provideHttpClient, withFetch } from "@angular/common/http";

describe("StatusHandlerService", () => {
	let service: StatusHandlerService;

	beforeEach(() => {
		TestBed.configureTestingModule({
			imports: [RouterModule.forRoot(routes)],
			providers: [provideHttpClient(withFetch())]
		});

		service = TestBed.inject(StatusHandlerService);
		spyOn(service["matSnackBar"], "open").and.stub();
	});

	it("should be created", () => {
		expect(service).toBeTruthy();
	});

	it("should log the user out on status 401", () => {
		spyOn(service["authService"], "logOut").and.stub();
		service.defaultStatusHandler(401);
		expect(service["authService"].logOut).toHaveBeenCalled();
	});

	it("should open a snackbar on status 500", () => {
		service.defaultStatusHandler(500);
		expect(service["matSnackBar"].open).toHaveBeenCalledWith("Serverfout, kom later terug", "Sluiten", { duration: 3000, verticalPosition: "top" });
	});

	it("should do nothing on status 200", () => {
		service.defaultStatusHandler(200);
		expect(service["matSnackBar"].open).not.toHaveBeenCalled();
	});

	it("should open a snackbar on status 400", () => {
		service.createStatusHandler(400, "Test");
		expect(service["matSnackBar"].open).toHaveBeenCalledWith("Test ongeldig", "Sluiten", { duration: 3000, verticalPosition: "top" });
	});

	it("should open a snackbar on status 409", () => {
		service.createStatusHandler(409, "Test");
		expect(service["matSnackBar"].open).toHaveBeenCalledWith("Test bestaat al", "Sluiten", { duration: 3000, verticalPosition: "top" });
	});
});
