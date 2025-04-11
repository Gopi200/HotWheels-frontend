import { Injectable } from "@angular/core";
import { RequestHandlerService } from "./request-handler.service";
import { Trip, TripRow } from "./trip";
import { HttpResponse } from "@angular/common/http";
import { StatusHandlerService } from "./status-handler.service";

@Injectable({
	providedIn: "root"
})
export class TripService {
	private trips: Trip[] = [];
	private tripSetLength: number = 50;

	public constructor(
		private requestHandlerService: RequestHandlerService,
		private statusHandlerService: StatusHandlerService
	) {}

	/**
	 * Gets a set of trips from the back-end.
	 * @returns The status of the response received from the back-end.
	 * @author Robin Walthuis
	 */
	public async getTrips(): Promise<number> {
		const setNumber: number = Math.floor(this.trips.length / this.tripSetLength);
		const response: HttpResponse<Trip[]> = await this.requestHandlerService.fetch(`/employee/trips/${setNumber}`, "GET");

		if (response.status === 200) {
			this.trips.push(...response.body!);
		}

		return response.status;
	}

	/**
	 * Gets trips from the back-end until it has the amount requested, then returns them as trip rows.
	 * @param amount The amount of trip rows being requested.
	 * @returns An array of trip rows.
	 * @author Robin Walthuis
	 */
	public async getRecentTripRows(amount: number): Promise<TripRow[]> {
		while (this.trips.length < amount) {
			const status: number = await this.getTrips();

			if (status !== 200) {
				this.statusHandlerService.defaultStatusHandler(status);
				break;
			}
		}

		const requestedTrips: Trip[] = this.trips.slice(0, amount);

		return requestedTrips.map((trip) => {
			return { business: trip.business ? "Zakelijk" : "Woon-werk", date: trip.date.toLocaleDateString(), distance: trip.distance };
		});
	}
}
