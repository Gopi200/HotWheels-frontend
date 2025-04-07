import { Component, OnInit } from "@angular/core";
import { MatTableModule } from "@angular/material/table";
import { DepartmentListService } from "../department-list.service";
import { DepartmentListData } from "../department-list";

@Component({
  selector: "app-department-list",
  imports: [MatTableModule],
  templateUrl: "./department-list.component.html",
  styleUrl: "./department-list.component.scss"
})
export class DepartmentListComponent implements OnInit{
  protected departmentData: DepartmentListData[] = [];

  protected displayedColumns: string[] = ["name", "change", "remove"];

  public constructor(private departmentListService: DepartmentListService) {
  }

  /**
   * @author Noah Benabdallah
   */
   public async ngOnInit(): Promise<void> {
     this.departmentData = await this.departmentListService.departmentListFetchrequest();
     console.log(this.departmentData);
  }
  
}
