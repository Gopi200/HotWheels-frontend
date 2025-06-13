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
		if (status === 0) {
			this.matSnackBar.open("Verbinding met de server kan niet worden gemaakt, kom later terug.", "Sluiten", { duration: 3000, verticalPosition: "top" });
		} else if (status === 200) {
			return;
		} else if (status === 401) {
			this.authService.logOut();
		} else if (status === 500) {
			this.matSnackBar.open("Serverfout, kom later terug", "Sluiten", { duration: 3000, verticalPosition: "top" });
		}
	}

	/**
	 * Handles create requests with more specific messages.
	 * @param status The HTTP response status
	 * @param subject The subject of the error message.
	 * @author Robin Walthuis
	 */
	public createStatusHandler(status: number, subject: string): void {
		this.defaultStatusHandler(status);

		if (status === 400) {
			this.matSnackBar.open(`${subject} ongeldig`, "Sluiten", { duration: 3000, verticalPosition: "top" });
		} else if (status === 409) {
			this.matSnackBar.open(`${subject} bestaat al`, "Sluiten", { duration: 3000, verticalPosition: "top" });
		}
	}

	/**
	 * Handles delete requests with more specific messages.
	 * @param status The HTTP response status
	 * @param subject The subject of the error message.
	 * @author Noah Benabdallah
	 */
	public deleteStatusHandler(status: number, subject: string): void {
		this.defaultStatusHandler(status);

		if (status === 200) {
			location.reload();
		} else if (status === 400) {
			this.matSnackBar.open(`${subject} is ongeldig`, "Sluiten", { duration: 3000, verticalPosition: "top" });
		} else if (status === 409) {
			this.matSnackBar.open(`${subject} kon niet verwijderd worden `, "Sluiten", { duration: 3000, verticalPosition: "top" });
		}
	}
}
