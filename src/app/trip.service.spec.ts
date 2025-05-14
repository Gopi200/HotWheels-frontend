import { fakeAsync, TestBed, tick } from "@angular/core/testing";

import { TripService } from "./trip.service";
import { provideHttpClient, withFetch } from "@angular/common/http";
import { HttpTestingController, provideHttpClientTesting, TestRequest } from "@angular/common/http/testing";
import { Trip, TripRow } from "./trip";

const dummyTrips: Trip[] = [
	{ distance: 50, business: true, date: 1744236000, emissionType: "Auto benzine" },
	{ distance: 10, business: false, date: 1744063200, emissionType: "Auto diesel" },
	{ distance: 10, business: false, date: 1744149600, emissionType: "Auto diesel" },
	{ distance: 10, business: false, date: 1744236000, emissionType: "Auto benzine" },
	{ distance: 30, business: false, date: 1744149600, emissionType: "Auto diesel" }
];

describe("TripService", () => {
	let service: TripService;
	let httpTestingController: HttpTestingController;

	beforeEach(() => {
		TestBed.configureTestingModule({
			providers: [provideHttpClient(withFetch()), provideHttpClientTesting()]
		});

		service = TestBed.inject(TripService);
		httpTestingController = TestBed.inject(HttpTestingController);
	});

	it("should be created", () => {
		expect(service).toBeTruthy();
	});

	it("should get the amount of trips if it is not yet known", () => {
		service.getRecentTripRows(5);
		const req: TestRequest = httpTestingController.expectOne("http://localhost:3002/employee/trips/amount");
		expect(req.request.method).toBe("GET");
	});

	it("should get trips if there are none cached", fakeAsync(() => {
		service["tripAmount"] = 10;
		service.getRecentTripRows(5);
		tick();
		const req: TestRequest = httpTestingController.expectOne("http://localhost:3002/employee/trips/0");
		expect(req.request.method).toBe("GET");
	}));

	it("should get trips if there are not enough cached", fakeAsync(() => {
		service["tripAmount"] = 60;
		service["trips"] = Array.from({ length: 50 }, () => {
			return dummyTrips[0];
		});
		service.getRecentTripRows(55);
		tick();
		const req: TestRequest = httpTestingController.expectOne("http://localhost:3002/employee/trips/1");
		expect(req.request.method).toBe("GET");
	}));

	it("should return the specified amount of trips", async () => {
		service["tripAmount"] = 5;
		service["trips"] = dummyTrips;
		const tripRows: TripRow[] = await service.getRecentTripRows(4);
		expect(tripRows.length).toBe(4);
	});

	it("should return all trips if the amount requested is greater than the total", async () => {
		service["tripAmount"] = 5;
		service["trips"] = dummyTrips;
		const tripRows: TripRow[] = await service.getRecentTripRows(10);
		expect(tripRows.length).toBe(5);
	});

	it("should populate the trips array until the requested amount is reached", fakeAsync(async () => {
		service["tripAmount"] = 60;
		const tripRowsPromise: Promise<TripRow[]> = service.getRecentTripRows(55);
		tick();
		const req1: TestRequest = httpTestingController.expectOne("http://localhost:3002/employee/trips/0");
		req1.flush(
			Array.from({ length: 50 }, () => {
				return dummyTrips[0];
			})
		);
		tick();
		const req2: TestRequest = httpTestingController.expectOne("http://localhost:3002/employee/trips/1");
		req2.flush(
			Array.from({ length: 10 }, () => {
				return dummyTrips[1];
			})
		);
		const tripRows: TripRow[] = await tripRowsPromise;
		expect(service["trips"].length).toBe(60);
		expect(tripRows.length).toBe(55);
	}));

	it("Should give different data depending on the page", () => {
		service["tripAmount"] = 5;
		service["trips"] = dummyTrips;
		service.updateTrips(0, 2);
		const trips1: TripRow[] = service.getTripSubject().getValue();

		expect(trips1.length).toBe(2);

		service.updateTrips(1, 2);
		const trips2: TripRow[] = service.getTripSubject().getValue();

		expect(trips2.length).toBe(2);
		expect(trips2).not.toEqual(trips1);
	});
});
