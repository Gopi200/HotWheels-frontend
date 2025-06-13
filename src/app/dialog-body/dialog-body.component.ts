import { Component, Inject } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from "@angular/material/dialog";

@Component({
	selector: "app-dialog-body",
	imports: [MatButtonModule, MatDialogModule],
	templateUrl: "./dialog-body.component.html",
	styleUrl: "./dialog-body.component.scss"
})
export class DialogBodyComponent {
	public constructor(
		public dialogRef: MatDialogRef<DialogBodyComponent>,
		@Inject(MAT_DIALOG_DATA) public title: string
	) {}
}
