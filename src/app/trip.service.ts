import { Injectable } from "@angular/core";
import { HttpResponse } from "@angular/common/http";
import { Trip, TripResponse, TripRow, TripSet } from "./trip";
import { RequestHandlerService } from "./request-handler.service";
import { StatusHandlerService } from "./status-handler.service";

@Injectable({
	providedIn: "root"
})
export class TripService {
	private trips: Trip[] = [];
	private tripSetLength: number = 50;
	private tripAmount: number = -1;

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
		if (this.trips.length < this.tripAmount) {
			const setNumber: number = Math.floor(this.trips.length / this.tripSetLength);
			const response: HttpResponse<Trip[]> = await this.requestHandlerService.fetch(`/employee/trips/${setNumber}`, "GET");

			if (response.status === 200) {
				this.trips.push(...response.body!);
			}

			return response.status;
		} else {
			throw new Error("No more trips to be requested");
		}
	}

	/**
	 * Gets trips from the back-end until it has the amount requested, then returns them as trip rows.
	 * @param amount The amount of trip rows being requested.
	 * @returns An array of trip rows.
	 * @author Robin Walthuis
	 */
	public async getRecentTripRows(amount: number): Promise<TripRow[]> {
		if (this.tripAmount === -1) {
			await this.getTripAmount();
		}

		if (amount > this.tripAmount) {
			amount = this.tripAmount;
		}

		while (this.trips.length < amount) {
			const status: number = await this.getTrips();

			if (status !== 200) {
				this.statusHandlerService.defaultStatusHandler(status);
				break;
			}
		}

		const requestedTrips: Trip[] = this.trips.slice(0, amount);

		return requestedTrips.map((trip) => {
			return { business: trip.business ? "Zakelijk" : "Woon-werk", date: new Date(trip.date).toLocaleDateString(), distance: trip.distance };
		});
	}

	/**
	 * Gets the amount of trips the current user has.
	 * @author Robin Walthuis
	 */
	private async getTripAmount(): Promise<void> {
		const response: HttpResponse<{ amount: number }> = await this.requestHandlerService.fetch("/employee/trips/amount", "GET");
		this.statusHandlerService.defaultStatusHandler(response.status);

		if (response.body?.amount) {
			this.tripAmount = response.body.amount;
		}
	}

	/**
	 * @param tripData Trip is param
	 * @returns status code
	 * @author Tin Nguyen
	 */
	public async tripRequest(tripData: Trip): Promise<TripResponse> {
		const response: HttpResponse<TripSet> = await this.requestHandlerService.fetch("/trip", "POST", { body: tripData });
		return new TripResponse(response.status, response.body!);
	}
}
