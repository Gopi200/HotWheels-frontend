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
        this.checkForSessionId();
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

    /**
     * Redirects the user to the login page if the cookies do not contain a session id.
     * @author Robin Walthuis
     */
    private checkForSessionId(): void {
        const cookies: string[] = document.cookie.split(";");

        for (let i: number = 0; i < cookies.length; i++) {
            const splitCookie: string[] = cookies[i].trim().split("=");

            if (splitCookie[0] === "sessionId") {
                return;
            }
        }

        this.router.navigate(["/login"]);
    }
}
