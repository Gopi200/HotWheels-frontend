import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { HeaderComponent } from "./header/header.component";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";

@Component({
	selector: "app-root",
	imports: [RouterOutlet, HeaderComponent, CommonModule],
	templateUrl: "./app.component.html",
	styleUrl: "./app.component.scss"
})
export class AppComponent {
	public title: string = "hot-wheels";

	public constructor(private router: Router) {
		this.checkForRole();
	}

  /**
   * Checks whether the current page is the login page.
   * @returns Whether the current page is the login page
   * @author Robin Walthuis
   */
	protected isLoginPage(): boolean {
		return this.router.url === "/login";
	}

  /**
   * Redirects the user to the login page if the session storage does not contain a role.
   * @author Finn Tigchelaar
   */
	private checkForRole(): void {
		if (!sessionStorage.getItem("Role")) {
			this.router.navigate(["/login"]);
		}
	}
}
