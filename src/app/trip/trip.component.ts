import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { MatSelectModule } from "@angular/material/select";
import { MatInputModule } from "@angular/material/input";
import { MatFormFieldModule } from "@angular/material/form-field";
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { provideNativeDateAdapter } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatRadioModule } from "@angular/material/radio";
import { MatButtonModule } from "@angular/material/button";
import { TripService } from "../trip.service";

@Component({
	selector: "app-trip",
	imports: [MatFormFieldModule, MatInputModule, MatSelectModule, MatDatepickerModule, FormsModule, ReactiveFormsModule, MatRadioModule, MatButtonModule],
	changeDetection: ChangeDetectionStrategy.Default,
	templateUrl: "./trip.component.html",
	styleUrl: "./trip.component.scss",
	providers: [provideNativeDateAdapter()]
})
export class TripComponent {
	public readonly range = new FormGroup<{
		start: FormControl<Date | null>;
		end: FormControl<Date | null>;
	}>({
		start: new FormControl<Date | null>(null),
		end: new FormControl<Date | null>(null)
	});
	public form: FormGroup = new FormGroup({
		"afma": new FormControl(),
		// eslint-disable-next-line @typescript-eslint/naming-convention
		"ma-brandstof": new FormControl(),

		"afdi": new FormControl(),
		// eslint-disable-next-line @typescript-eslint/naming-convention
		"di-brandstof": new FormControl(),

		"afwo": new FormControl(),
		// eslint-disable-next-line @typescript-eslint/naming-convention
		"wo-brandstof": new FormControl(),

		"afdo": new FormControl(),
		// eslint-disable-next-line @typescript-eslint/naming-convention
		"do-brandstof": new FormControl(),

		"afvr": new FormControl(),
		// eslint-disable-next-line @typescript-eslint/naming-convention
		"vr-brandstof": new FormControl(),

		"afza": new FormControl(),
		// eslint-disable-next-line @typescript-eslint/naming-convention
		"za-brandstof": new FormControl(),

		"afzo": new FormControl(),
		// eslint-disable-next-line @typescript-eslint/naming-convention
		"zo-brandstof": new FormControl()
	});

	public tripSubmit() {
		const button = document.createElement("button");
		document.body.appendChild(button);
	}
}



	// public form: FormGroup<{ distance: FormControl; emissionType: FormControl; date: FormControl; business: FormControl }> = new FormGroup<{
	// 	distance: FormControl;
	// 	emissionType: FormControl;
	// 	date: FormControl;
	// 	business: FormControl;
	// }>({
	// 	distance: new FormControl(),
	// 	emissionType: new FormControl(),
	// 	date: new FormControl(),
	// 	business: new FormControl()
	// });