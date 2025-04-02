import { Injectable } from "@angular/core";
import { RequestLoginData, ResponseData, ResponseInterface } from "./userdata.model";
import { HttpClient, HttpErrorResponse, HttpResponse } from "@angular/common/http";
import { firstValueFrom } from "rxjs";

@Injectable({
	providedIn: "root"
})
export class UserService {
	public constructor(private httpClient: HttpClient) {}

    /**
     * Sends a request to log in to the back-end.
     * @param loginData An object containing the email and the password of the user loggin in.
     * @returns A ResponseData object containing a status code and a response body containing a role.
     * @author Finn Tigchelaar
     */
	public async loginRequest(loginData: RequestLoginData): Promise<ResponseData> {
		return new Promise<ResponseData>((resolve, _reject) => {
			this.httpClient.post<ResponseInterface>("http://localhost:3002/login", loginData, { withCredentials: true, observe: "response" }).subscribe({
				next: (response) => {
					resolve(new ResponseData(response.status, response.body as ResponseInterface));
				},
				error: (error) => {
					resolve(new ResponseData(error.status, error.error as ResponseInterface));
				}
			});
		});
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
		try {
			const response: HttpResponse<string> = await firstValueFrom(this.httpClient.delete("http://localhost:3002/session", { withCredentials: true, observe: "response", responseType: "text" }));
			return response.status;
		} catch (error) {
			return (error as HttpErrorResponse).status;
		}
	}
}
