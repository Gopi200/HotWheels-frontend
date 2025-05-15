import { Injectable } from "@angular/core";
import { HttpResponse } from "@angular/common/http";
import { Trip, TripRow } from "./trip";
import { RequestHandlerService } from "./request-handler.service";
import { StatusHandlerService } from "./status-handler.service";
import { BehaviorSubject } from "rxjs";

@Injectable({
	providedIn: "root"
})
export class TripService {
	private trips: Trip[] = [];
	private tripSetLength: number = 50;
	private tripAmount: number = -1;
	private tripSubject: BehaviorSubject<TripRow[]> = new BehaviorSubject<TripRow[]>([]);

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
		amount = Math.min(amount, await this.getTripAmount());

		while (this.trips.length < amount) {
			const status: number = await this.getTrips();

			if (status !== 200) {
				this.statusHandlerService.defaultStatusHandler(status);
				break;
			}
		}

		const requestedTrips: Trip[] = this.trips.slice(0, amount);

		return requestedTrips.map((trip) => {
			return { business: trip.business ? "Zakelijk" : "Woon-werk", date: new Date(trip.date * 1000).toLocaleDateString(), distance: trip.distance, emissionType: trip.emissionType };
		});
	}

	/**
	 * Gets the amount of trips the current user has.
	 * @returns The amount of trips the user has.
	 * @author Robin Walthuis
	 */
	public async getTripAmount(): Promise<number> {
		if (this.tripAmount === -1) {
			const response: HttpResponse<{ amount: number }> = await this.requestHandlerService.fetch("/employee/trips/amount", "GET");
			this.statusHandlerService.defaultStatusHandler(response.status);

			if (response.body?.amount) {
				this.tripAmount = response.body.amount;
			}
		}

		return this.tripAmount;
	}

	/**
	 * Gets sets of trips until either all the the trips have been retrieved or the requested page is ready to be displayed.
	 * @param pageNumber Is the number of the page.
	 * @param pageSize Is the size of the page.
	 * @author Robin Walthuis
	 */
	public async updateTrips(pageNumber: number, pageSize: number): Promise<void> {
		while ((pageNumber + 2) * pageSize > this.trips.length && this.trips.length < this.tripAmount) {
			const status: number = await this.getTrips();

			if (status !== 200) {
				this.statusHandlerService.defaultStatusHandler(status);
				break;
			}
		}

		this.tripSubject.next(
			this.trips.slice(pageNumber * pageSize, (pageNumber + 1) * pageSize).map((trip) => {
				return { business: trip.business ? "Zakelijk" : "Woon-werk", date: new Date(trip.date * 1000).toLocaleDateString(), distance: trip.distance, emissionType: trip.emissionType };
			})
		);
	}

	/**
	 * Gets the trip behavior subject.
	 * @returns The trip behavior subject
	 * @author Robin Walthuis
	 */
	public getTripSubject(): BehaviorSubject<TripRow[]> {
		return this.tripSubject;
	}

	/**
	 * Sends a request to create new trips to the back-end.
	 * @param tripData The trips to be created.
	 * @author Robin Walthuis
	 */
	public async createTrips(tripData: Trip[]): Promise<void> {
		const response: HttpResponse<Trip[]> = await this.requestHandlerService.fetch("/employee/trip", "POST", { body: tripData });
		this.statusHandlerService.createStatusHandler(response.status, "Rit");
	}
}
