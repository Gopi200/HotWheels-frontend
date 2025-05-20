import { Component, OnInit } from "@angular/core";
import { MatTableModule } from "@angular/material/table";
import { MatInputModule } from "@angular/material/input";
import { MatFormFieldModule } from "@angular/material/form-field";
import { DepartmentListService } from "../department-list.service";
import { ResponseDepartmentData } from "../department-list";
import { MatButtonModule } from "@angular/material/button";
import { MatDialog, MatDialogRef } from "@angular/material/dialog";
import { DialogBodyComponent } from "../dialog-body/dialog-body.component";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";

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
		private dialog: MatDialog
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
	public openDialog(department: ResponseDepartmentData): void {
		const oldName: string = department.name;
		const newName: string = this.newNames[oldName]?.trim();

		if (!newName || newName === oldName) {
			console.warn("geen geldige nieuwe naam opgegeven");
			return;
		}

		const dialogRef: MatDialogRef<DialogBodyComponent> = this.dialog.open(DialogBodyComponent, {
			width: "400px",
			data: department
		});

		dialogRef.afterClosed().subscribe((result) => {
			if (result === "bevestigd") {
				// eventueel: herladen of data aanpassen
				this.departmentListService
					.updateDepartments(oldName, newName)
					.then(() => {
						department.name = newName;
					})
					.catch((err: number) => {
						console.error("update mislukt", err);
					});
			}
		});
	}
}
