import { Component, OnInit } from "@angular/core";
import { MatTableModule } from "@angular/material/table";
import { YearreportService } from "../yearreport.service";
import { YearReportResponseData } from "../yearreport";

@Component({
  selector: "app-yearreport",
  imports: [MatTableModule],
  templateUrl: "./yearreport.component.html",
  styleUrl: "./yearreport.component.scss"
})
export class YearreportComponent implements OnInit {
  protected yearReportData: YearReportResponseData | undefined;

  protected displayedColumns: string[] = ["vehicle", "business", "commuting"];

  public constructor(private yearReportService: YearreportService) {
    
  }


  /**
   * @author Noah Benabdallah
   */
  public async ngOnInit(): Promise<void> {
    this.yearReportData = await this.yearReportService.yearReportRequest();
  }

}
