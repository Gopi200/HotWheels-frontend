import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TripHistoryComponent } from "./trip-history.component";
import { provideHttpClient, withFetch } from "@angular/common/http";
import { RouterModule } from "@angular/router";
import { routes } from "../app.routes";

describe("TripHistoryComponent", () => {
	let component: TripHistoryComponent;
	let fixture: ComponentFixture<TripHistoryComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [TripHistoryComponent, RouterModule.forRoot(routes)],
			providers: [provideHttpClient(withFetch())]
		}).compileComponents();

		fixture = TestBed.createComponent(TripHistoryComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});
});
