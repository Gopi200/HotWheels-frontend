import { Injectable } from "@angular/core";
import { MatSnackBar } from "@angular/material/snack-bar";
import { AuthService } from "./auth.service";

@Injectable({
	providedIn: "root"
})
export class StatusHandlerService {
	public constructor(
		private matSnackBar: MatSnackBar,
		private authService: AuthService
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
			this.authService.logOut();
		} else if (status === 500) {
			this.matSnackBar.open("Serverfout, kom later terug", "Sluiten", { duration: 3000, verticalPosition: "top" });
		} else {
			this.matSnackBar.open("Een onbekende error is ontstaan", "Sluiten", { duration: 3000, verticalPosition: "top" });
		}
	}
}
