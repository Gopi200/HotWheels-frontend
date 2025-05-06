import { Injectable } from "@angular/core";
import { HttpResponse } from "@angular/common/http";
import { Trip, TripResponse } from "./trip";
import { RequestHandlerService } from "./request-handler.service";

@Injectable({
	providedIn: "root"
})
export class TripService {
	public constructor(private requestHandlerService: RequestHandlerService) {}

	/**
	 * @param _tripData Trip is param
	 * @returns status code
	 * @author Tin Nguyen
	 */
	public async tripRequest(_tripData: Trip): Promise<TripResponse> {
		const response: HttpResponse<Trip> = await this.requestHandlerService.fetch("/trip", "POST", { body: _tripData });
		return new TripResponse(response.status, response.body!);
	}
}