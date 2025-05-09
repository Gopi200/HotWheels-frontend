import { ComponentFixture, TestBed } from "@angular/core/testing";
import { DialogBodyComponent } from "./dialog-body.component";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";

describe("DialogBodyComponent", () => {
  let component: DialogBodyComponent;
  let fixture: ComponentFixture<DialogBodyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DialogBodyComponent],
      providers: [
        { provide: MatDialogRef, useValue: {} },
        { provide: MAT_DIALOG_DATA, useValue: {} }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DialogBodyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
