import { Component, OnInit } from "@angular/core";
import { MatCardModule } from "@angular/material/card";
import { MatDividerModule } from "@angular/material/divider";
import { MatTableModule } from "@angular/material/table";
import { EmissionService } from "../emission.service";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { NgIf } from "@angular/common";
import { UserEmission } from "../user-emission";
import { MatSnackBar } from "@angular/material/snack-bar";
import { UserService } from "../user.service";
import { Router } from "@angular/router";
import { TripRow } from "../trip";
import { TripService } from "../trip.service";

@Component({
	selector: "app-dashboard",
	imports: [MatCardModule, MatDividerModule, MatProgressSpinnerModule, NgIf, MatTableModule],
	templateUrl: "./dashboard.component.html",
	styleUrl: "./dashboard.component.scss"
})
export class DashboardComponent implements OnInit {
	public distance: number = -1;
	public emission: number = -1;
	public tripDataSource: TripRow[] = [
		// { distance: 50, business: "Zakelijk", date: "10-04-2025" },
		// { distance: 10, business: "Woon-werk", date: "08-04-2025" },
		// { distance: 10, business: "Woon-werk", date: "09-04-2025" },
		// { distance: 10, business: "Woon-werk", date: "10-04-2025" },
		// { distance: 30, business: "Zakelijk", date: "09-04-2025" }
	];
	public tripDisplayedColumns: string[] = ["distance", "business", "date"];

	public constructor(
		private emissionService: EmissionService,
		private matSnackBar: MatSnackBar,
		private userService: UserService,
		private router: Router,
		private tripService: TripService
	) {}

	/**
	 * Gets distance, emission and recent trips when the component loads in.
	 * @author Robin Walthuis
	 */
	public async ngOnInit(): Promise<void> {
		this.getEmission();
		this.tripDataSource = await this.tripService.getRecentTripRows(5);
	}

	/**
	 * Gets emission and handles errors.
	 * @author Robin Walthuis
	 */
	private async getEmission(): Promise<void> {
		const response: UserEmission | null = await this.emissionService.getEmission();

		if (response) {
			this.distance = response.distance;
			this.emission = response.emission;
		}
	}
}
