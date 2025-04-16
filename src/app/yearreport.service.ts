import { Injectable } from "@angular/core";
import { YearReportResponseData } from "./yearreport";
import { RequestHandlerService } from "./request-handler.service";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { Observable } from "rxjs";

@Injectable({
  providedIn: "root"
})
export class YearreportService {

  private apiUrl: string = "http://localhost:3002/admin/yearreport";

  // public constructor(private requestHandlerService: RequestHandlerService) { }
  public constructor(private http: HttpClient) { }

  /**
   * @returns YearReportResponseData
   * @author Noah Benabdallah
   */
  // YearResponseData is not an array because i expect two catagories with both their own keys within.
  // public async yearReportRequest(): Promise<YearReportResponseData> {
  //   const response: HttpResponse<YearReportResponseData> = await this.requestHandlerService.fetch("/admin/yearreport", "GET");
  //    return new YearReportResponseData(response.body!.businessVehicles, response.body!.commutingVehicles, response.body!.totalEmission);
  // };

  public yearReportRequest(): Observable<YearReportResponseData> {
    return this.http.get<YearReportResponseData>(this.apiUrl, {
      withCredentials: true
    });
  }
}
