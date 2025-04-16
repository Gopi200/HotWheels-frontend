import { Component, OnInit } from "@angular/core";
import { MatTableModule } from "@angular/material/table";
import { MatCardModule } from "@angular/material/card";
import { MatDividerModule } from "@angular/material/divider";
import { YearreportService } from "../yearreport.service";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { NgIf } from "@angular/common";
import { YearReportResponseData } from "../yearreport";
//import { YearReportResponseData } from "../yearreport";

@Component({
  selector: "app-yearreport",
  imports: [MatTableModule, MatCardModule, MatProgressSpinnerModule, MatDividerModule, NgIf],
  templateUrl: "./yearreport.component.html",
  styleUrl: "./yearreport.component.scss"
})
export class YearreportComponent implements OnInit {
  
  
  protected totalEmission: number = 0;
  protected tableData: { vehicle: string, business: number, commuting: number }[] = [];

  protected displayedColumns: string[] = ["vehicle", "business", "commuting"];

  public constructor(private yearReportService: YearreportService,) {
  }


  /**
   * @author Noah Benabdallah
   */
  public async ngOnInit(): Promise<void> {
    const yearReportData: YearReportResponseData = await this.yearReportService.yearReportRequest();
    this.tableData = Object.entries(yearReportData.businessVehicles).map((businessVehicle) => {
      return { vehicle: businessVehicle[0], business: businessVehicle[1], commuting: yearReportData.commutingVehicles[businessVehicle[0]]};
    });
    
    this.totalEmission = yearReportData.totalEmission.totalEmission;
  }
}
