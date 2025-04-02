import { Injectable } from '@angular/core';
import { DepartmentListData, ResponseDepartmentData} from './department-list';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DepartmentListService {
  private departmentName: DepartmentListData[] = [];

  constructor(private httpClient: HttpClient) { }

  async departmentListFetchrequest(): Promise<DepartmentListData[]> {
    const response = await firstValueFrom(
      this.httpClient.get<DepartmentListData[]>(
        `http://localhost:3002/admin/department-list`,
        {
          withCredentials: true,
        }
      )
    );
    // response.forEach((departmentData) => {
    //   this.departmentName.push({
    //     name: departmentData.name
    //   });
    // });
    return response.map(departmentData => ({
      name: departmentData.name
    }));
   
  }

}
