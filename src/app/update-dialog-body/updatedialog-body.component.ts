/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, Inject } from "@angular/core";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";

@Component({
	selector: "app-dialog-body",
	imports: [],
	templateUrl: "./updatedialog-body.component.html",
	styleUrl: "./updatedialog-body.component.scss"
})
export class UpdateDialogBodyComponent {
	public constructor(
		public dialogRef: MatDialogRef<UpdateDialogBodyComponent>,
		@Inject(MAT_DIALOG_DATA) public data: any
	) {}
}
