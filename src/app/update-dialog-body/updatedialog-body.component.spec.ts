import { ComponentFixture, TestBed } from "@angular/core/testing";
import { UpdateDialogBodyComponent } from "./updatedialog-body.component";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";

describe("DialogBodyComponent", () => {
	let component: UpdateDialogBodyComponent;
	let fixture: ComponentFixture<UpdateDialogBodyComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [UpdateDialogBodyComponent],
			providers: [
				{ provide: MatDialogRef, useValue: {} },
				{ provide: MAT_DIALOG_DATA, useValue: {} }
			]
		}).compileComponents();

		fixture = TestBed.createComponent(UpdateDialogBodyComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});
});
