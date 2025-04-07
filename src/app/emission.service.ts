import { Injectable } from "@angular/core";
import { RequestHandlerService } from "./request-handler.service";
import { HttpResponse } from "@angular/common/http";

@Injectable({
	providedIn: "root"
})
export class EmissionService {
	public constructor(private requestHandler: RequestHandlerService) {}

	/**
	 * Gets emission in KGCO2 and driven distance this year.
	 * @returns The distance driven and emission this year.
	 * @author Robin Walthuis
	 */
	public async getEmission(): Promise<{ distance: number; emission: number }> {
		const response: HttpResponse<{ distance: number; emission: number }> = await this.requestHandler.fetch("/employee/emission", "GET");
		return response.body!;
	}
}
