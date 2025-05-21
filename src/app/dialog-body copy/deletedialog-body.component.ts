/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, Inject } from "@angular/core";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";

@Component({
	selector: "app-dialog-body",
	imports: [],
	templateUrl: "./deletedialog-body.component.html",
	styleUrl: "./deletedialog-body.component.scss"
})
export class DeleteDialogBodyComponent {
	public constructor(
		public dialogRef: MatDialogRef<DeleteDialogBodyComponent>,
		@Inject(MAT_DIALOG_DATA) public data: any
	) {}
}
