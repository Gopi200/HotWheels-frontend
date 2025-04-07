import { Component } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { Router, RouterModule } from "@angular/router";
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatMenuModule } from "@angular/material/menu";
import { MatIconModule } from "@angular/material/icon";
import { CommonModule } from "@angular/common";
import { UserService } from "../user.service";

@Component({
	selector: "app-header",
	imports: [MatButtonModule, RouterModule, MatToolbarModule, MatMenuModule, MatIconModule, CommonModule],
	templateUrl: "./header.component.html",
	styleUrl: "./header.component.scss"
})
export class HeaderComponent {
	protected role: string | null = sessionStorage.getItem("Role");

	public constructor(
		private userService: UserService,
		private router: Router
	) {}

	/**
	 * Logs the user out and redirects them to the login page.
	 * @author Robin Walthuis
	 */
	public async logOut(): Promise<void> {
		await this.userService.logOut();
		this.router.navigate(["/login"]);
	}
}
