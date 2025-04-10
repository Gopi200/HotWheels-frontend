import { Component, OnInit } from "@angular/core";
import { MatCardModule } from "@angular/material/card";
import { MatDividerModule } from "@angular/material/divider";
import { EmissionService } from "../emission.service";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { NgIf } from "@angular/common";
import { UserEmission } from "../user-emission";
import { MatSnackBar } from "@angular/material/snack-bar";
import { UserService } from "../user.service";
import { Router } from "@angular/router";

@Component({
	selector: "app-dashboard",
	imports: [MatCardModule, MatDividerModule, MatProgressSpinnerModule, NgIf],
	templateUrl: "./dashboard.component.html",
	styleUrl: "./dashboard.component.scss"
})
export class DashboardComponent implements OnInit {
	public distance: number = -1;
	public emission: number = -1;

	public constructor(
		private emissionService: EmissionService,
		private matSnackBar: MatSnackBar,
		private userService: UserService,
		private router: Router
	) {}

	/**
	 * Gets distance and emission when the component loads in.
	 * @author Robin Walthuis
	 */
	public async ngOnInit(): Promise<void> {
		const response: { status: number; body: UserEmission } = await this.emissionService.getEmission();

		if (response.status === 200) {
			this.distance = response.body.distance;
			this.emission = response.body.emission;
		} else if (response.status === 401) {
			this.userService.logOut();
			this.router.navigate(["/login"]);
		} else if (response.status === 500) {
			this.matSnackBar.open("Serverfout, kom later terug", "Sluiten", { duration: 3000, verticalPosition: "top" });
		} else {
			this.matSnackBar.open("Een onbekende error is ontstaan", "Sluiten", { duration: 3000, verticalPosition: "top" });
		}
	}
}
