import { Component, Input } from "@angular/core";
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";

@Component({
	selector: "app-trip-day",
	imports: [MatFormFieldModule, MatInputModule, MatSelectModule, FormsModule, ReactiveFormsModule],
	templateUrl: "./trip-day.component.html",
	styleUrl: "./trip-day.component.scss"
})
export class TripDayComponent {
	@Input({ required: true })
	public day!: string;

	@Input({ required: true })
	public emissionTypes!: string[];

	public form: FormGroup<{ distance: FormControl<number | null>; emissionType: FormControl<string | null> }> = new FormGroup<{ distance: FormControl; emissionType: FormControl }>({
		distance: new FormControl(),
		emissionType: new FormControl()
	});
}
