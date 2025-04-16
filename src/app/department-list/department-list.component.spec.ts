import { ComponentFixture, TestBed } from "@angular/core/testing";
import { DepartmentListComponent } from "./department-list.component";
import { HarnessLoader } from "@angular/cdk/testing";
import { TestbedHarnessEnvironment } from "@angular/cdk/testing/testbed";
import { RouterModule } from "@angular/router";
import { routes } from "../app.routes";
import { provideHttpClient, withFetch } from "@angular/common/http";

describe("DepartmentListComponent", () => {
	let component: DepartmentListComponent;
	let fixture: ComponentFixture<DepartmentListComponent>;
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	let loader: HarnessLoader;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [DepartmentListComponent, RouterModule.forRoot(routes)],
			providers: [provideHttpClient(withFetch())]
		}).compileComponents();

		fixture = TestBed.createComponent(DepartmentListComponent);
		loader = TestbedHarnessEnvironment.loader(fixture);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});
});
