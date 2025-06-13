import { Injectable } from "@angular/core";
import { YearReportResponseData } from "./yearreport";
import { HttpResponse } from "@angular/common/http";
import { RequestHandlerService } from "./request-handler.service";
import { StatusHandlerService } from "./status-handler.service";

@Injectable({
	providedIn: "root"
})
export class YearreportService {
	private apiUrl: string = "http://localhost:3002/admin/yearreport";

	public constructor(private requestHandlerService: RequestHandlerService, private statusHandlerService: StatusHandlerService) {}

	/**
	 * @returns YearReportResponseData
	 * @author Noah Benabdallah
	 */
	//YearResponseData is not an array because i expect two catagories with both their own keys within.
	public async yearReportRequest(): Promise<YearReportResponseData> {
		const response: HttpResponse<YearReportResponseData> = await this.requestHandlerService.fetch("/admin/yearreport", "GET");
		this.statusHandlerService.defaultStatusHandler(response.status);
		return new YearReportResponseData(response.body!.businessVehicles, response.body!.commutingVehicles, response.body!.totalEmission);
	}
}
