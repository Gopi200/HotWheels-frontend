import { ComponentFixture, TestBed } from "@angular/core/testing";
import { DepartmentListComponent } from "./department-list.component";
import { RouterModule } from "@angular/router";
import { routes } from "../app.routes";
import { provideHttpClient, withFetch } from "@angular/common/http";

describe("DepartmentListComponent", () => {
	let component: DepartmentListComponent;
	let fixture: ComponentFixture<DepartmentListComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [DepartmentListComponent, RouterModule.forRoot(routes)],
			providers: [provideHttpClient(withFetch())]
		}).compileComponents();

		fixture = TestBed.createComponent(DepartmentListComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});
});
