import { CollectionViewer, DataSource } from "@angular/cdk/collections";
import { TripRow } from "./trip";
import { Observable } from "rxjs";
import { TripService } from "./trip.service";

export class TripDataSource implements DataSource<TripRow> {
	public constructor(private tripService: TripService) {}

	/**
	 * Connects a collection viewer (such as a data-table) to this data source. Note that the stream provided will be accessed during change detection and should not directly change values that are bound in template views.
	 * @param _collectionViewer The component that exposes a view over the data provided by this data source.
	 * @returns — Observable that emits a new value when the data changes.
	 * @author Robin Walthuis
	 */
	public connect(_collectionViewer: CollectionViewer): Observable<readonly TripRow[]> {
		return this.tripService.getTripSubject().asObservable();
	}

	/**
	 * Disconnects a collection viewer (such as a data-table) from this data source. Can be used to perform any clean-up or tear-down operations when a view is being destroyed.
	 * @param _collectionViewer The component that exposes a view over the data provided by this data source.
	 * @author Robin Walthuis
	 */
	//eslint-disable-next-line @typescript-eslint/no-empty-function
	public disconnect(_collectionViewer: CollectionViewer): void {}

	/**
	 * Gets a set of the specified area from the service.
	 * @param pageNumber Is the number of the page.
	 * @param pageSize Is the size of the page.
	 * @author Robin Walthuis
	 */
	public async loadTrips(pageNumber: number, pageSize: number): Promise<void> {
		console.log("loadTrips called")
		await this.tripService.updateTrips(pageNumber, pageSize);
	}
}
