/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, Inject } from "@angular/core";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-dialog-body",
  imports: [],
  templateUrl: "./dialog-body.component.html",
  styleUrl: "./dialog-body.component.scss"
})
export class DialogBodyComponent {
  public constructor(
    public dialogRef: MatDialogRef<DialogBodyComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }
}
