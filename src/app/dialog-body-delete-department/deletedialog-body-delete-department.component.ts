/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, Inject } from "@angular/core";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";

@Component({
	selector: "app-dialog-body",
	imports: [],
	templateUrl: "./deletedialog-body.component.html",
	styleUrl: "./deletedialog-body.component.scss"
})
export class DeleteDepartmentDialogBodyComponent {
	public constructor(
		public dialogRef: MatDialogRef<DeleteDepartmentDialogBodyComponent>,
		@Inject(MAT_DIALOG_DATA) public data: any
	) {}
}
