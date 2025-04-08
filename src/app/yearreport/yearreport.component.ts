import { Component, OnInit } from "@angular/core";
import { MatTableModule } from "@angular/material/table";

@Component({
  selector: "app-yearreport",
  imports: [MatTableModule],
  templateUrl: "./yearreport.component.html",
  styleUrl: "./yearreport.component.scss"
})
export class YearreportComponent implements OnInit {

  public constructor() {
    
  }


  /**
   * @author Noah Benabdallah
   */
  public async ngOnInit(): Promise<void> {
    throw new Error("Method not implemented.");
  }

}
