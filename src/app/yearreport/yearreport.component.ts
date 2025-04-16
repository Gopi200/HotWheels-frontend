import { Component, OnInit } from "@angular/core";
import { MatTableModule } from "@angular/material/table";
import { MatCardModule } from "@angular/material/card";
import { MatDividerModule } from "@angular/material/divider";
import { YearreportService } from "../yearreport.service";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { NgIf } from "@angular/common";
//import { YearReportResponseData } from "../yearreport";

@Component({
  selector: "app-yearreport",
  imports: [MatTableModule, MatCardModule, MatProgressSpinnerModule, MatDividerModule, NgIf],
  templateUrl: "./yearreport.component.html",
  styleUrl: "./yearreport.component.scss"
})
export class YearreportComponent implements OnInit {
  // protected yearReportData!: YearReportResponseData;
  protected businessVehicleArray: { name: string, value: number }[] = [];
  protected commutingVehicleArray: { name: string, value: number }[] = [];
  protected totalEmission: number = 0;
  protected tableData: { vehicle: string, business: number, commuting: number }[] = [];

  protected displayedColumns: string[] = ["vehicle", "business", "commuting"];

  public constructor(private yearReportService: YearreportService, ) {
  }


  /**
   * @author Noah Benabdallah
   */
  public async ngOnInit(): Promise<void> {
    // this.yearReportData = await this.yearReportService.yearReportRequest();
    this.yearReportService.yearReportRequest().subscribe((data) => {
      //zet objecten om in arrays
      this.businessVehicleArray = Object.entries(data.businessVehicles).map(([key, value]) => ({
        name: key,
        value: value
      }));

      this.commutingVehicleArray = Object.entries(data.commutingVehicles).map(([key, value]) => ({
        name: key,
        value: value
      }));

      const vehicleMap: Map<string, {
        vehicle: string;
        business: number;
        commuting: number;
      }> = new Map<string, { vehicle: string, business: number, commuting: number }>();

      this.businessVehicleArray.forEach(item => {
        vehicleMap.set(item.name, {
          vehicle: item.name,
          business: item.value,
          commuting: 0
        });
      });

      this.commutingVehicleArray.forEach(item => {
        if (vehicleMap.has(item.name)) {
          vehicleMap.get(item.name)!.commuting = item.value;
        } else {
          vehicleMap.set(item.name, {
            vehicle: item.name,
            business: 0,
            commuting: item.value
          });
        }
      });

      // Zet het om naar array
      this.tableData = Array.from(vehicleMap.values());    

      this.totalEmission = data.totalEmission.totalEmission;

    });
  }
}
