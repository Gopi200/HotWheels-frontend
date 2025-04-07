import { Injectable } from "@angular/core";
import { RequestLoginData, ResponseData, ResponseInterface } from "./userdata.model";
import { HttpResponse } from "@angular/common/http";
import { RequestHandlerService } from "./request-handler.service";

@Injectable({
    providedIn: "root"
})
export class UserService {
    public constructor(private requestHandlerService: RequestHandlerService) { }

    /**
     * Sends a request to log in to the back-end.
     * @param loginData An object containing the email and the password of the user loggin in.
     * @returns A ResponseData object containing a status code and a response body containing a role.
     * @author Finn Tigchelaar
     */
    public async loginRequest(loginData: RequestLoginData): Promise<ResponseData> {
        const response: HttpResponse<ResponseInterface> = await this.requestHandlerService.fetch("/login", "POST", { body: loginData });
        return new ResponseData(response.status, response.body!);
    }

    /**
     * Sets the session id cookie to be expired.
     * @author Robin Walthuis
     */
    private deleteSessionIdCookie(): void {
        document.cookie = "sessionId=; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    }

    /**
     * Goes through all the steps required to properly log out a user.
     * @author Robin Walthuis
     */
    public async logOut(): Promise<void> {
        await this.sendLogOutRequest();
        this.deleteSessionIdCookie();
        sessionStorage.removeItem("Role");
    }

    /**
     * Requests to delete the session.
     * @returns The response status
     * @author Robin Walthuis
     */
    private async sendLogOutRequest(): Promise<number> {
        const response: HttpResponse<string> = await this.requestHandlerService.fetch("/session", "DELETE");
        return response.status;
    }
}
