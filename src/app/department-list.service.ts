import { Injectable } from "@angular/core";
import { DepartmentListData, ResponseDepartmentData} from "./department-list";
import { HttpClient } from "@angular/common/http";
import { firstValueFrom } from "rxjs";

@Injectable({
  providedIn: "root"
})
export class DepartmentListService {

  public constructor(private httpClient: HttpClient) { }

 /**
  * @returns response.map "Het resultaat van response"
  * @author Noah Benabdallah
  */
  public async departmentListFetchrequest(): Promise<ResponseDepartmentData[]> {
    const response: DepartmentListData[] = await firstValueFrom(
      this.httpClient.get<DepartmentListData[]>(
        `http://localhost:3002/admin/department-list`,
        {
          withCredentials: true,
        }
      )
    );
    return response.map((departmentData) => { return new ResponseDepartmentData(departmentData.name); }); //De map itereert over het resultaat van response. 
   
  }

}
