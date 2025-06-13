import { Injectable } from "@angular/core";
import { DepartmentDataResponse, DepartmentListData, ResponseDepartmentData, UpdateDepartmentData, UpdateDepartmentList } from "./department-list";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { firstValueFrom } from "rxjs";
import { RequestHandlerService } from "./request-handler.service";
import { StatusHandlerService } from "./status-handler.service";

@Injectable({
	providedIn: "root"
})
export class DepartmentListService {
	public constructor(
		private httpClient: HttpClient,
		private requestHandlerService: RequestHandlerService,
		private statusHandlerService: StatusHandlerService
	) {}

	/**
	 * @returns response.map "Het resultaat van response"
	 * @author Noah Benabdallah
	 */
	public async departmentListFetchrequest(): Promise<ResponseDepartmentData[]> {
		const response: HttpResponse<DepartmentListData[]> = await this.requestHandlerService.fetch("/admin/department-list", "GET");
		this.statusHandlerService.defaultStatusHandler(response.status);

		return response.body!.map((departmentData) => {
			return new ResponseDepartmentData(departmentData.name);
		}); //De map itereert over het resultaat van response.
	}

	/**
	 * @param newDepartment is of the class ResponseDepartmentData
	 * @returns a new ResponseAccount
	 * @author Noah Benabdallah
	 */
	public async createDepartmentRequest(newDepartment: ResponseDepartmentData): Promise<DepartmentDataResponse> {
		const response: HttpResponse<DepartmentListData> = await this.requestHandlerService.fetch("/admin/department-list", "POST", { body: { name: newDepartment.name } });
		this.statusHandlerService.createStatusHandler(response.status, "Department created");
		return new DepartmentDataResponse(response.status, response.body!);
	}

	/**
	 * @param oldName is the current name of the department
	 * @param newName is the new input value.
	 * @returns returns a new class
	 * @author Noah Benabdallah
	 */
	public async updateDepartments(oldName: string, newName: string): Promise<UpdateDepartmentData> {
		const body: UpdateDepartmentList = { oldName, newName };

		const response: UpdateDepartmentList = await firstValueFrom(
			this.httpClient.put<UpdateDepartmentList>(`http://localhost:3002/admin/department-list`, body, {
				withCredentials: true
			})
		);
		return new UpdateDepartmentData(response.oldName, response.newName);
	}

	/**
	 * This sends delete request to the backend.
	 * @param deleteName is the name of de deleted department in string
	 * @returns a new DepartmentDataResponse object.
	 * @author Noah Benabdallah
	 */
	public async deleteDepartment(deleteName: string): Promise<DepartmentDataResponse> {
		const response: HttpResponse<DepartmentListData> = await this.requestHandlerService.fetch("/admin/department-list", "DELETE", {
			body: {
				name: deleteName
			}
		});
		this.statusHandlerService.deleteStatusHandler(response.status, "Deze afdeling");
		return new DepartmentDataResponse(response.status, response.body!);
	}
}
