import { ComponentFixture, TestBed } from "@angular/core/testing";
import { DeleteDialogBodyComponent } from "./deletedialog-body.component";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";

describe("DialogBodyComponent", () => {
	let component: DeleteDialogBodyComponent;
	let fixture: ComponentFixture<DeleteDialogBodyComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [DeleteDialogBodyComponent],
			providers: [
				{ provide: MatDialogRef, useValue: {} },
				{ provide: MAT_DIALOG_DATA, useValue: {} }
			]
		}).compileComponents();

		fixture = TestBed.createComponent(DeleteDialogBodyComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});
});
