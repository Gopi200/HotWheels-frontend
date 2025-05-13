import { BehaviorSubject } from "rxjs";
import { TripDataSource } from "./trip-data-source";
import { TripService } from "./trip.service";
import { TripRow } from "./trip";

describe("TripDataSource", () => {
	let dataSource: TripDataSource;
	let tripServiceMock: jasmine.SpyObj<TripService>;

	beforeEach(() => {
		tripServiceMock = jasmine.createSpyObj("TripService", ["getTripSubject", "updateTrips"]);
		tripServiceMock.getTripSubject.and.returnValue(new BehaviorSubject<TripRow[]>([]));
		dataSource = new TripDataSource(tripServiceMock);
	});

	it("should create an instance", () => {
		expect(dataSource).toBeTruthy();
	});
});
