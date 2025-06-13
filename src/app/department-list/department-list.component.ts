import { Component, OnInit } from "@angular/core";
import { MatTableModule } from "@angular/material/table";
import { MatInputModule } from "@angular/material/input";
import { MatFormFieldModule } from "@angular/material/form-field";
import { DepartmentListService } from "../department-list.service";
import { ResponseDepartmentData } from "../department-list";
import { MatButtonModule } from "@angular/material/button";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { DialogService } from "../dialog.service";

@Component({
	selector: "app-department-list",
	imports: [MatTableModule, MatInputModule, MatFormFieldModule, MatButtonModule, FormsModule, RouterModule],
	templateUrl: "./department-list.component.html",
	styleUrl: "./department-list.component.scss"
})
export class DepartmentListComponent implements OnInit {
	protected departmentData: ResponseDepartmentData[] = [];
	public newNames: Record<string, string> = {};

	protected displayedColumns: string[] = ["name", "change", "remove"];

	public constructor(
		private departmentListService: DepartmentListService,
		private dialogService: DialogService
	) {
		//private property so that you can access it inside the class but not outside the class in new instance.
	}

	/**
	 * @author Noah Benabdallah
	 */
	public async ngOnInit(): Promise<void> {
		this.departmentData = await this.departmentListService.departmentListFetchrequest();
	}

	/**
	 * @param department is of type ResponseDepartmentData
	 * @author Noah Benabdallah
	 */
	public openChangeDialog(department: ResponseDepartmentData): void {
		const oldName: string = department.name;
		const newName: string = this.newNames[oldName]?.trim();

		if (!newName || newName === oldName) {
			console.warn("geen geldige nieuwe naam opgegeven");
			return;
		}

		this.dialogService.openConfirmationDialog("Bewerk afdeling", async () => {
			await this.departmentListService.updateDepartments(oldName, newName);
			department.name = newName;
		});
	}

	/**
	 * @param department is of type ResponseDepartmentData
	 * @author Noah Benabdallah
	 */
	public openDeleteDialog(department: ResponseDepartmentData): void {
		const name: string = department.name;

		if (!name) {
			console.warn("geen afdeling verwijderd");
			return;
		}

		this.dialogService.openConfirmationDialog("Verwijder afdeling", () => {
			this.departmentListService.deleteDepartment(name);
		});
	}
}
