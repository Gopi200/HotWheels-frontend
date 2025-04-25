import { Injectable } from "@angular/core";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Router } from "@angular/router";
import { UserService } from "./user.service";

@Injectable({
	providedIn: "root"
})
export class StatusHandlerService {
	public constructor(
		private router: Router,
		private matSnackBar: MatSnackBar,
		private userService: UserService
	) {}

	/**
	 * Handles common http statuses.
	 * @param status The HTTP response status.
	 * @author Robin Walthuis
	 */
	public defaultStatusHandler(status: number): void {
		if (status === 200) {
			return;
		} else if (status === 401) {
			this.userService.logOut();
			this.router.navigate(["/login"]);
		} else if (status === 500) {
			this.matSnackBar.open("Serverfout, kom later terug", "Sluiten", { duration: 3000, verticalPosition: "top" });
		} else {
			this.matSnackBar.open("Een onbekende error is ontstaan", "Sluiten", { duration: 3000, verticalPosition: "top" });
		}
	}
}
