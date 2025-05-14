import { Injectable } from "@angular/core";
import { DepartmentListData, ResponseDepartmentData, UpdateDepartmentData, UpdateDepartmentList } from "./department-list";
import { HttpClient } from "@angular/common/http";
import { firstValueFrom } from "rxjs";

@Injectable({
	providedIn: "root"
})
export class DepartmentListService {
	public constructor(private httpClient: HttpClient) {}

	/**
	 * @returns response.map "Het resultaat van response"
	 * @author Noah Benabdallah
	 */
	public async departmentListFetchrequest(): Promise<ResponseDepartmentData[]> {
		const response: DepartmentListData[] = await firstValueFrom(
			this.httpClient.get<DepartmentListData[]>(`http://localhost:3002/admin/department-list`, {
				withCredentials: true
			})
		);
		return response.map((departmentData) => {
			return new ResponseDepartmentData(departmentData.name);
		}); //De map itereert over het resultaat van response.
	}

	/**
	 * @param oldName is the current name of the department
	 * @param newName is the new input value.
	 * @returns returns a new class 
	 * @author Noah Benabdallah
	 */
	public async updateDepartments(oldName: string, newName: string): Promise<UpdateDepartmentData>{
		const body: UpdateDepartmentList = { oldName, newName };

		const response: UpdateDepartmentList = await firstValueFrom(
			this.httpClient.put<UpdateDepartmentList>(
				`http://localhost:3002/admin/department-list`, body,
				{
					withCredentials: true
				})
		);
		return new UpdateDepartmentData(response.oldName, response.newName);
	}
}
