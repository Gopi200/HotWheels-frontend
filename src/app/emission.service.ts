import { Injectable } from "@angular/core";
import { RequestHandlerService } from "./request-handler.service";
import { HttpResponse } from "@angular/common/http";
import { UserEmission } from "./user-emission";
import { StatusHandlerService } from "./status-handler.service";

@Injectable({
	providedIn: "root"
})
export class EmissionService {
	public constructor(
		private requestHandlerService: RequestHandlerService,
		private statusHandlerService: StatusHandlerService
	) {}

	/**
	 * Gets emission in KGCO2 and driven distance this year.
	 * @returns The distance driven and emission this year.
	 * @author Robin Walthuis
	 */
	public async getEmission(): Promise<UserEmission | null> {
		const response: HttpResponse<UserEmission> = await this.requestHandlerService.fetch(`/employee/emission/${new Date(Date.now()).getFullYear()}`, "GET");
		this.statusHandlerService.defaultStatusHandler(response.status);
		return response.body!;
	}

	/**
	 * Gets emission types from the back-end.
	 * @returns An array of emission types.
	 * @author Robin Walthuis
	 */
	public async getEmissionTypes(): Promise<string[]> {
		const response: HttpResponse<string[]> = await this.requestHandlerService.fetch("/employee/emission/types", "GET");
		this.statusHandlerService.defaultStatusHandler(response.status);

		if (response.status === 200) {
			return response.body!;
		} else {
			throw new Error(response.statusText);
		}
	}
}
