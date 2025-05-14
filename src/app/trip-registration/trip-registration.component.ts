import { ChangeDetectionStrategy, Component, OnInit, QueryList, ViewChildren } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { provideNativeDateAdapter } from "@angular/material/core";
import { DateRange, MatCalendar } from "@angular/material/datepicker";
import { MatRadioModule } from "@angular/material/radio";
import { MatButtonModule } from "@angular/material/button";
import { TripDayComponent } from "../trip-day/trip-day.component";
import { TripService } from "../trip.service";
import { Trip } from "../trip";
import { MatCardModule } from "@angular/material/card";

@Component({
	selector: "app-trip",
	imports: [FormsModule, MatRadioModule, MatButtonModule, TripDayComponent, MatCardModule, MatCalendar],
	changeDetection: ChangeDetectionStrategy.Default,
	templateUrl: "./trip-registration.component.html",
	styleUrl: "./trip-registration.component.scss",
	providers: [provideNativeDateAdapter()]
})
export class TripComponent implements OnInit {
	@ViewChildren(TripDayComponent)
	private tripDays!: QueryList<TripDayComponent>;
	public business?: boolean;
	public selectedDate?: DateRange<Date>;
	public weekdays: string[] = ["Maandag", "Dinsdag", "Woensdag", "Donderdag", "Vrijdag", "Zaterdag", "Zondag"];
	public emissionTypes!: string[];

	public constructor(private tripService: TripService) {}

	/**
	 * Changes the selected date range in the date picker.
	 * @param inputDate The date currently being selected.
	 * @author Robin Walthuis
	 */
	public changeSelection(inputDate: Date): void {
		inputDate.setDate(inputDate.getDate() - inputDate.getDay());
		this.selectedDate = new DateRange<Date>(inputDate, new Date(inputDate.getTime() + 518400000));
	}

	/**
	 * Validates whether non-optional values are entered correctly.
	 * @returns A boolean of whether the inputs were valid.
	 * @author Robin Walthuis
	 */
	private validateInput(): boolean {
		let valid: boolean = true;

		if (!this.selectedDate) {
			valid = false;
			throw new Error("No date selected");
		}

		if (this.business === undefined) {
			valid = false;
			throw new Error("No business selected");
		}

		return valid;
	}

	/**
	 * Submits the trips to the back-end.
	 * @author Robin Walthuis
	 */
	public submitForm(): void {
		const trips: Trip[] = [];

		this.validateInput();

		const startDate: number = Math.floor(this.selectedDate!.start!.getTime() / 1000);
		let offset: number = 0;

		for (const trip of this.tripDays) {
			offset++;
			const tripDayData: { emissionType: null | string; distance: null | number } = trip.form.value as { emissionType: null | string; distance: null | number };

			if ((tripDayData.distance === null) !== (tripDayData.emissionType === null)) {
				throw new Error("Both values for a date need to be filled");
			} else if (tripDayData.distance !== null && tripDayData.emissionType !== null) {
				trips.push({ date: startDate + offset * 86400, emissionType: tripDayData.emissionType, distance: tripDayData.distance, business: this.business! });
			}
		}

		this.tripService.createTrips(trips);
	}

	public async ngOnInit(): Promise<void> {
		this.emissionTypes = ["Diesel", "Elektrisch", "Benzine"];
	}
}
