import { Injectable } from "@angular/core";
import { MatDialog, MatDialogRef } from "@angular/material/dialog";
import { DialogBodyComponent } from "./dialog-body/dialog-body.component";

@Injectable({
	providedIn: "root"
})
export class DialogService {
	public constructor(private dialog: MatDialog) {}

	/**
	 * Opens a confirmation dialog with a specified title that runs the callback function when confirmed.
	 * @param title The title of the confirmation dialog that will be opened.
	 * @param callback The callback function that will be run when the dialog confirm button is pressed
	 * @author Robin Walthuis
	 */
	public openConfirmationDialog(title: string, callback: () => void | Promise<void>): void {
		const dialogRef: MatDialogRef<DialogBodyComponent> = this.dialog.open(DialogBodyComponent, {
			width: "400px",
			data: title
		});

		dialogRef.afterClosed().subscribe((result) => {
			if (result) {
				callback();
			}
		});
	}
}
