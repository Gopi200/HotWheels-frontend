/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, Inject } from "@angular/core";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-dialog-body",
  imports: [],
  template: `
    <h1 mat-dialog-title>Bewerk afdeling</h1>
    <div mat-dialog-content>
      <p>Naam wijzigen van "{{ data.name }}"</p>
      <!-- Voeg eventueel een form toe -->
    </div>
    <div mat-dialog-actions>
      <button mat-button (click)="dialogRef.close()">Annuleren</button>
      <button mat-button color="primary" (click)="dialogRef.close('bevestigd')">Aanpassen</button>
    </div>
  `,
  styleUrl: "./dialog-body.component.scss"
})
export class DialogBodyComponent {
  public constructor(
    public dialogRef: MatDialogRef<DialogBodyComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }
}
