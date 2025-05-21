import { ChangeDetectionStrategy, Component, Inject, OnInit, QueryList, ViewChildren } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE, MatNativeDateModule } from "@angular/material/core";
import { DateRange, MatCalendar } from "@angular/material/datepicker";
import { MatRadioModule } from "@angular/material/radio";
import { MatButtonModule } from "@angular/material/button";
import { TripDayComponent } from "../trip-day/trip-day.component";
import { TripService } from "../trip.service";
import { Trip } from "../trip";
import { MatCardModule } from "@angular/material/card";
import { EmissionService } from "../emission.service";
import { MatSnackBar } from "@angular/material/snack-bar";
import { CustomDateAdapter } from "../custom-date-adapter";

@Component({
	selector: "app-trip",
	imports: [FormsModule, MatRadioModule, MatButtonModule, TripDayComponent, MatCardModule, MatCalendar, MatNativeDateModule],
	changeDetection: ChangeDetectionStrategy.Default,
	templateUrl: "./trip-registration.component.html",
	styleUrl: "./trip-registration.component.scss",
	providers: [{ provide: DateAdapter, useClass: CustomDateAdapter }]
})
export class TripRegistrationComponent implements OnInit {
	@ViewChildren(TripDayComponent)
	private tripDays!: QueryList<TripDayComponent>;
	public business?: boolean;
	public selectedDate?: DateRange<Date>;
	public weekdays: string[];
	public emissionTypes!: string[];

	public constructor(
		private tripService: TripService,
		private emissionService: EmissionService,
		private matSnackBar: MatSnackBar,
		@Inject(MAT_DATE_LOCALE) locale: string
	) {
		this.weekdays = this.generateWeekdays(locale);
	}

	/**
	 * Generates a set of weekdays based on the current locale.
	 * @param locale The locale the weekday names will be based on.
	 * @returns An array of weekday names.
	 * @author Robin Walthuis
	 */
	private generateWeekdays(locale: string): string[] {
		return Array.from({ length: 7 }, (_, i) => {
			const dayName: string = new Date(1, 0, i).toLocaleString(locale, { weekday: "long" });
			return dayName[0].toUpperCase() + dayName.slice(1);
		});
	}

	/**
	 * Changes the selected date range in the date picker.
	 * @param inputDate The date currently being selected.
	 * @author Robin Walthuis
	 */
	public changeSelection(inputDate: Date): void {
		inputDate.setDate(inputDate.getDate() - inputDate.getDay() + 1);
		this.selectedDate = new DateRange<Date>(inputDate, new Date(inputDate.getTime() + 86400000 * (this.weekdays.length - 1)));
	}

	/**
	 * Validates whether the selected date is entered correctly.
	 * @returns A boolean of whether the selected date was valid.
	 * @author Robin Walthuis
	 */
	private validateSelectedDate(): boolean {
		const valid: boolean = this.selectedDate !== undefined;

		if (!valid) {
			this.matSnackBar.open("Geen datum geselecteerd", "Sluiten", { duration: 3000, verticalPosition: "top" });
		}

		return valid;
	}

	/**
	 * Validates whether the business is entered correctly.
	 * @returns A boolean of whether the business was valid.
	 * @author Robin Walthuis
	 */
	private validateBusiness(): boolean {
		const valid: boolean = this.business !== undefined;

		if (!valid) {
			this.matSnackBar.open("Geen zakelijkheid geselecteerd", "Sluiten", { duration: 3000, verticalPosition: "top" });
		}

		return valid;
	}

	/**
	 * Validates whether non-optional values are entered correctly.
	 * @returns A boolean of whether the inputs were valid.
	 * @author Robin Walthuis
	 */
	private validateInput(): boolean {
		return this.validateSelectedDate() && this.validateBusiness();
	}

	/**
	 * Gets trips from the trip day components.
	 * @returns An array of trips.
	 * @author Robin Walthuis
	 */
	private getTrips(): Trip[] {
		const trips: Trip[] = [];
		const startDate: number = Math.floor(this.selectedDate!.start!.getTime() / 1000) - 86400;
		let offset: number = 0;

		for (const trip of this.tripDays) {
			offset++;
			const tripDayData: { emissionType: null | string; distance: null | number } = trip.form.value as { emissionType: null | string; distance: null | number };

			if ((tripDayData.distance === null) !== (tripDayData.emissionType === null)) {
				this.matSnackBar.open("Beide waardes voor een rit moeten ingevuld zijn", "Sluiten", { duration: 3000, verticalPosition: "top" });
				throw new Error("Both values for a date need to be filled");
			} else if (tripDayData.distance !== null && tripDayData.emissionType !== null) {
				trips.push({ date: startDate + offset * 86400, emissionType: tripDayData.emissionType, distance: tripDayData.distance, business: this.business! });
			}
		}

		return trips;
	}

	/**
	 * Submits the trips to the back-end.
	 * @author Robin Walthuis
	 */
	public submitForm(): void {
		if (this.validateInput()) {
			const trips: Trip[] = this.getTrips();

			if (trips.length === 0) {
				this.matSnackBar.open("Geen ritten zijn ingevuld", "Sluiten", { duration: 3000, verticalPosition: "top" });
			} else {
				this.tripService.createTrips(trips);
			}
		}
	}

	public async ngOnInit(): Promise<void> {
		this.emissionTypes = await this.emissionService.getEmissionTypes();
	}
}
