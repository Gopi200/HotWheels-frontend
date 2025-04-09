import { Injectable } from "@angular/core";
import { YearReportResponseData, YearReportInterface } from "./yearreport";
import { RequestHandlerService } from "./request-handler.service";
import { HttpResponse } from "@angular/common/http";

@Injectable({
  providedIn: "root"
})
export class YearreportService {

  public constructor(private requestHandlerService: RequestHandlerService) { }
  
/**
 * @returns YearReportResponseData
 * @author Noah Benabdallah
 */
  // YearResponseData is not an array because i expect two catagories with both their own keys within.
  public async yearReportRequest(): Promise<YearReportResponseData> {
    const response: HttpResponse<YearReportInterface> = await this.requestHandlerService.fetch("/admin/yearreport", "GET");
     return new YearReportResponseData(response.body!.businessVehicles, response.body!.commutingVehicles);
  };
}
