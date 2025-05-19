import { ComponentFixture, TestBed } from "@angular/core/testing";

import { TripRegistrationComponent } from "./trip-registration.component";
import { provideHttpClient, withFetch } from "@angular/common/http";

describe("TripRegistrationComponent", () => {
	let component: TripRegistrationComponent;
	let fixture: ComponentFixture<TripRegistrationComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [TripRegistrationComponent],
			providers: [provideHttpClient(withFetch())]
		}).compileComponents();

		fixture = TestBed.createComponent(TripRegistrationComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});

	it("Should create all correct weekdays", () => {
		const generatedWeekdays: string[] = component["generateWeekdays"]("nl-NL");
		const hardcodedWeekdays: string[] = ["Maandag", "Dinsdag", "Woensdag", "Donderdag", "Vrijdag", "Zaterdag", "Zondag"];

		expect(generatedWeekdays).toEqual(hardcodedWeekdays);
	});
});
