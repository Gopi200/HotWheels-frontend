import { ComponentFixture, TestBed } from "@angular/core/testing";
import { DeleteDepartmentDialogBodyComponent } from "./deletedialog-body-delete-department.component";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";

describe("DialogBodyComponent", () => {
	let component: DeleteDepartmentDialogBodyComponent;
	let fixture: ComponentFixture<DeleteDepartmentDialogBodyComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [DeleteDepartmentDialogBodyComponent],
			providers: [
				{ provide: MatDialogRef, useValue: {} },
				{ provide: MAT_DIALOG_DATA, useValue: {} }
			]
		}).compileComponents();

		fixture = TestBed.createComponent(DeleteDepartmentDialogBodyComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});
});
