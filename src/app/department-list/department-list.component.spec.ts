import { ComponentFixture, TestBed } from "@angular/core/testing";
import { DepartmentListComponent } from "./department-list.component";
import { RouterModule } from "@angular/router";
import { routes } from "../app.routes";
import { provideHttpClient, withFetch } from "@angular/common/http";

describe("DepartmentListComponent", () => {
	let component: DepartmentListComponent;
	let fixture: ComponentFixture<DepartmentListComponent>;
<<<<<<< HEAD
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	let loader: HarnessLoader;
=======
>>>>>>> 3fffe00fbe76c232d809d91a873dbf1fbb01d096

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [DepartmentListComponent, RouterModule.forRoot(routes)],
			providers: [provideHttpClient(withFetch())]
		}).compileComponents();

		fixture = TestBed.createComponent(DepartmentListComponent);
<<<<<<< HEAD
		loader = TestbedHarnessEnvironment.loader(fixture);
=======
>>>>>>> 3fffe00fbe76c232d809d91a873dbf1fbb01d096
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});
});
