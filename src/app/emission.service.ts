import { Injectable } from "@angular/core";
import { RequestHandlerService } from "./request-handler.service";
import { HttpResponse } from "@angular/common/http";
import { UserEmission } from "./user-emission";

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
	public async getEmission(): Promise<{ status: number; body: UserEmission }> {
		const response: HttpResponse<UserEmission> = await this.requestHandler.fetch(`/employee/emission/${new Date(Date.now()).getFullYear()}`, "GET");
		return { status: response.status, body: response.body! };
	}
}
